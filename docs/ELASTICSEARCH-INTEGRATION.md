# Tích hợp Elasticsearch — học + deploy prod

Mục đích chính: **học cách gắn Elasticsearch vào hệ thống chat microservice thật** (event-driven, membership, SoT Postgres), rồi **đưa search lên prod** cùng stack deploy hiện tại — không nhồi ES vào Lightsail 2 GB.

Làm local trước (hiểu từng lớp), prod chỉ đổi URL/auth sang managed và bật indexer trong compose apps.

---

## Bạn sẽ học được gì

| Lớp | Khái niệm |
|-----|-----------|
| Data | Postgres = source of truth; ES = read model / search index (CQRS nhẹ) |
| Sync | Index **async** qua RabbitMQ `message.created` — không block gửi tin |
| Security | Filter `roomId` theo `RoomMember` — search không được lộ tin room lạ |
| Ops | Local Docker profile vs **managed ES** trên prod; backfill tin cũ |
| API | Full-text query + highlight; gắn vào gateway/JWT như API chat hiện có |
| UI ops | **Kibana** — Dev Tools, Discover, Index Management (học query / xem doc không cần chỉ `curl`) |

---

## Kiến trúc mục tiêu

```
Client (search UI / API)
  → Gateway (JWT)
  → chat-service (hoặc search-service)
       → kiểm tra RoomMember (membership)
       → Elasticsearch (full-text)
  ← hits (messageId, roomId, snippet, createdAt)

Ops / học (không expose ra internet prod):
  Kibana → Elasticsearch
    (Dev Tools, Discover, Index Management)

Ghi tin (đã có):
  chat-service persist Postgres
    → RabbitMQ chat.exchange / message.created
    → notification + analytics (+ search indexer mới)
         → index document vào Elasticsearch
```

**Hiện trạng (code):** đã có profile Compose `search` (ES + Kibana), `search-service` (index async), API search trên `chat-service`, queue `chat.search.queue`. Còn lại: chạy local, backfill, gắn Elastic Cloud trên prod.

**Prod (giữ nguyên hướng deploy hiện tại):**

```
Vercel (frontend)
  → VPS: gateway + auth + chat + notification + analytics (+ indexer) + Caddy
       → Aiven PostgreSQL / Redis Cloud / CloudAMQP
       → Elastic Cloud (ES + Kibana hosted)  ← thêm
```

Đánh dấu `[ ]` khi xong. Làm **theo thứ tự** (local → API → backfill → prod managed).

---

## Phạm vi tính năng (MVP học + prod)

| Use case | Ưu tiên | Ghi chú |
|----------|---------|---------|
| Full-text search tin nhắn (theo room / các room đã join) | **Chính** | Đủ để học index + query + authz |
| Search user (`displayName` / `email`) | Phụ | Sau khi MVP message search ổn |
| Search tên room | Nice-to-have | Volume thấp |
| Kibana (local + Elastic Cloud) | **Học / ops** | Không thay search API của app; dùng để debug index |

**Nguyên tắc:**

1. Postgres = source of truth; ES = search index.
2. Index **async** qua RabbitMQ (cùng pattern notification + analytics).
3. Mọi hit phải qua **membership** trước khi trả client.
4. **Local:** ES + **Kibana** trong Docker (profile `search`) để học. **Prod:** Elastic Cloud (ES + Kibana sẵn) — app trên VPS chỉ là **client**; không cài ES/Kibana trên Lightsail 2 GB.
5. Kibana chỉ cho dev/ops (localhost hoặc login Elastic Cloud) — **không** public qua Caddy ra user cuối.

---

## Bước 1 — Runtime: local học, prod managed

### Local (dev — bắt buộc để học)

Mục tiêu học: cluster health, index/doc API, thử query bằng `curl` **và Kibana Dev Tools** trước khi viết Nest.

- [ ] Thêm service **Elasticsearch** + **Kibana** vào `backend/docker-compose.yml` với **profile** riêng `search` — không bật mặc định cùng `postgres redis rabbitmq`.
- [ ] ES image: `docker.elastic.co/elasticsearch/elasticsearch:8.15.0` (single-node, tắt security local nếu chỉ máy dev).
- [ ] Kibana image **cùng major.minor** với ES: `docker.elastic.co/kibana/kibana:8.15.0` (lệch version → Kibana không kết nối được).
- [ ] ES: port `9200`, `ES_JAVA_OPTS=-Xms512m -Xmx512m`, volume `es_data`.
- [ ] Kibana: port `5601`, `ELASTICSEARCH_HOSTS=http://elasticsearch:9200`, `depends_on` ES healthy.
- [ ] Laptop nên ≥ 8 GB RAM khi bật ES + Kibana cùng lúc (mỗi bên ~512MB–1GB heap + overhead).

```yaml
# Phác thảo — thêm vào backend/docker-compose.yml
elasticsearch:
  image: docker.elastic.co/elasticsearch/elasticsearch:8.15.0
  profiles: ["search"]
  environment:
    - discovery.type=single-node
    - xpack.security.enabled=false
    - ES_JAVA_OPTS=-Xms512m -Xmx512m
  ports:
    - "9200:9200"
  volumes:
    - es_data:/usr/share/elasticsearch/data
  healthcheck:
    test: ["CMD-SHELL", "curl -sf http://localhost:9200/_cluster/health || exit 1"]
    interval: 10s
    timeout: 5s
    retries: 10

kibana:
  image: docker.elastic.co/kibana/kibana:8.15.0
  profiles: ["search"]
  depends_on:
    elasticsearch:
      condition: service_healthy
  environment:
    - ELASTICSEARCH_HOSTS=http://elasticsearch:9200
    # Local tắt security ES → Kibana cũng không cần enrollment token
    - xpack.security.enabled=false
  ports:
    - "5601:5601"
  healthcheck:
    test: ["CMD-SHELL", "curl -sf http://localhost:5601/api/status || exit 1"]
    interval: 15s
    timeout: 10s
    retries: 20
```

Nhớ khai báo volume ở cuối file compose (nếu chưa có):

```yaml
volumes:
  es_data:
```

```bash
cd backend
docker compose --profile search up -d elasticsearch kibana
curl -s http://localhost:9200 | head
# Mở trình duyệt: http://localhost:5601
```

**Xong → báo:** ES JSON OK + Kibana UI load được tại `:5601`.

#### Học nhanh trên Kibana (local)

- [ ] **Dev Tools** → Console: `GET _cluster/health`, `PUT messages`, `POST messages/_doc/...`, `GET messages/_search`.
- [ ] **Stack Management → Index Management**: xem index `messages`, doc count, mapping.
- [ ] **Discover** (sau khi tạo data view `messages*`): duyệt document realtime khi indexer chạy.
- [ ] Thử cùng query mà Search API sẽ dùng (bool + `match` + `filter` `roomId`) trong Dev Tools trước khi code Nest.

**Không** route Kibana qua Caddy/VPS public — chỉ `localhost:5601` trên máy dev.

### Prod / staging (vẫn deploy — managed ES + Kibana Cloud)

Cùng lúc học local, chuẩn bị prod: app trên VPS **không chạy** image Elasticsearch/Kibana; chỉ cần env trỏ cluster managed.

- [ ] Tạo deployment **Elastic Cloud** (trial nếu có) — region gần VPS (vd. Singapore). Cloud kèm **Kibana hosted** (URL dạng `https://….kb.…cloud.es.io:9243`).
- [ ] Lấy `ELASTICSEARCH_NODE` + API key (hoặc user/password) cho app Nest.
- [ ] Đăng nhập Kibana Cloud (cùng account deployment) để Dev Tools / Discover trên **prod index** khi debug — không expose Kibana ra domain chat.
- [ ] Thêm env vào `.env` VPS / secrets (không commit). Local và prod **cùng client Nest** — chỉ khác URL/auth.
- [ ] Cập nhật `docs/DEPLOY-STEPS.md`: bước “Elastic Cloud (ES + Kibana)” sau CloudAMQP; smoke search API trên domain thật.
- [ ] Deploy apps (`--profile apps`) trên Lightsail — **không** `--profile search` (không chạy ES/Kibana container trên VPS 2 GB).

**Xong → báo:** ES endpoint từ VPS curl OK + mở được Kibana Cloud (login), chưa public qua Caddy.

**Học gì ở bước này:** tách “chạy ES/Kibana” khỏi “dùng ES”; Kibana Cloud = cùng kỹ năng Dev Tools như local.

---

## Bước 2 — Thiết kế index

Index đề xuất: `messages` (một index; filter theo `roomId` lúc query).

### Mapping gợi ý

Index hỗ trợ **từ** (`content` + standard analyzer) và **chuỗi ký tự / substring** (`content.ngram`, ngram 1–20, gồm letter/digit/punctuation/symbol).

Search query dùng `bool.should`: `match` content + `match_phrase_prefix` + `match` `content.ngram`.

Nếu index cũ thiếu `content.ngram`, `ensureMessagesIndex` sẽ xóa và tạo lại → chạy lại backfill.

```json
{
  "settings": {
    "number_of_shards": 1,
    "number_of_replicas": 0,
    "analysis": {
      "analyzer": {
        "message_analyzer": {
          "type": "custom",
          "tokenizer": "standard",
          "filter": ["lowercase", "asciifolding"]
        }
      }
    }
  },
  "mappings": {
    "properties": {
      "messageId": { "type": "keyword" },
      "roomId": { "type": "keyword" },
      "senderId": { "type": "keyword" },
      "content": {
        "type": "text",
        "analyzer": "message_analyzer",
        "fields": {
          "keyword": { "type": "keyword", "ignore_above": 256 }
        }
      },
      "createdAt": { "type": "date" }
    }
  }
}
```

- Document `_id` = `messageId` (idempotent khi re-index / retry consumer).
- Nguồn field khớp `MessageCreatedEvent` hiện có:

```ts
// @pkg/contracts — đã có
interface MessageCreatedEvent {
  messageId: string;
  roomId: string;
  senderId: string;
  content: string;
  createdAt: string; // ISO
}
```

- [ ] Tạo index bằng script bootstrap hoặc `PUT /messages` khi service start (idempotent).
- [ ] (Optional sau) denormalize `roomName` nếu UI search cần hiển thị tên room không join thêm Postgres.

**Xong → báo:** `GET /messages/_mapping` OK.

---

## Bước 3 — Contracts & queue mới

Giống pattern `notification` / `analytics`:

- [ ] Trong `backend/packages/contracts/src/rabbitmq.ts`:
  - Thêm queue: `SEARCH_INDEX: 'chat.search.queue'`
  - Thêm DLQ: `SEARCH_INDEX_DLQ: 'chat.search.dlq'`
  - Bind routing key `message.created` (và sau này `message.deleted` nếu có soft-delete).
- [ ] Build/publish package contracts để apps nhận type mới.
- [ ] Không đổi payload `MessageCreatedEvent` trừ khi thiếu field bắt buộc cho index.

**Xong → báo:** queue `chat.search.queue` bind `message.created` trên `chat.exchange`.

---

## Bước 4 — Chọn chỗ đặt indexer

Hai hướng (chọn **một**):

| Hướng | Khi nào |
|-------|---------|
| **A. Consumer mới trong `analytics-service` hoặc `notification-service`** | Nhanh, ít service; lệch trách nhiệm |
| **B. App Nest mới `search-service`** (khuyến nghị nếu search lớn dần) | Tách rõ: index + search API; scale độc lập |

Checklist chung cho indexer:

- [ ] Subscribe `chat.search.queue`.
- [ ] On `message.created` → `index` / `upsert` document vào ES (`_id = messageId`).
- [ ] Idempotency: Redis key kiểu `search:indexed:{messageId}` (TTL) **hoặc** dựa vào ES upsert theo `_id`.
- [ ] Lỗi → nack / DLQ; log rõ `messageId`.
- [ ] Health: ping ES trong `/health` của service chứa indexer.

**Xong → báo:** gửi 1 tin → document xuất hiện trong `GET /messages/_doc/{messageId}`.

---

## Bước 5 — Client Elasticsearch trong Nest

- [ ] Thêm dependency `@elastic/elasticsearch` (hoặc `@nestjs/elasticsearch` nếu team muốn module wrapper) vào app chứa indexer / search API.
- [ ] Config qua env (đưa vào `@pkg/config` nếu các service khác cũng cần):

```env
ELASTICSEARCH_NODE=http://localhost:9200
# Prod ví dụ:
# ELASTICSEARCH_NODE=https://xxxx.es.amazonaws.com:443
# ELASTICSEARCH_API_KEY=...
```

- [ ] Module `ElasticsearchModule` inject client; không hard-code URL trong service.
- [ ] Local compose: service app phụ thuộc `elasticsearch` healthy khi chạy profile `search`.

**Xong → báo:** service start thành công khi ES lên; fail rõ ràng khi ES down (không silent).

---

## Bước 6 — Search API (auth + membership)

Đặt API trên **chat-service** (đã có `RoomMember` + Prisma) **hoặc** search-service gọi chat nội bộ để verify member.

### Endpoint đề xuất

```http
GET /rooms/:roomId/messages/search?q=hello&limit=20
Authorization: Bearer <access_token>
```

Hoặc search nhiều room đã join:

```http
GET /messages/search?q=hello&limit=20
```

### Luồng xử lý

1. JWT → `userId` (qua gateway như các route chat hiện có).
2. `assertMember(roomId, userId)` **hoặc** lấy danh sách `roomId` user đã join.
3. Query ES:

```json
{
  "query": {
    "bool": {
      "must": [
        { "match": { "content": { "query": "hello", "operator": "and" } } }
      ],
      "filter": [
        { "terms": { "roomId": ["<allowed-room-ids>"] } }
      ]
    }
  },
  "sort": [{ "createdAt": "desc" }],
  "size": 20,
  "highlight": {
    "fields": { "content": {} }
  }
}
```

4. Trả về: `messageId`, `roomId`, `senderId`, `content` (hoặc highlight), `createdAt`.
5. **Không** trả hit thuộc room user không join — kể cả khi ES trả về (defense in depth: luôn `filter` + assert).

- [ ] Implement endpoint + DTO query (`q` min length, `limit` max).
- [ ] Rate limit (gateway đã có rate limit — xác nhận path search nằm trong policy).
- [ ] Caddy / routing: nếu API trên chat-service, path `/rooms*` / `/messages*` đã route sẵn — khớp prefix hiện có trong edge config.

**Xong → báo:** curl search với JWT member → 200 + hits; user ngoài room → 403 / rỗng đúng policy.

---

## Bước 7 — Backfill dữ liệu cũ

Tin nhắn tạo **trước** khi bật indexer chỉ nằm trong Postgres.

- [ ] Script one-shot (Nest command / `tsx` / SQL cursor) đọc `Message` theo batch (`id` / `createdAt`).
- [ ] Bulk index vào ES (`bulk` API), `_id = messageId`.
- [ ] Chạy trên môi trường có `DATABASE_URL` chat_db + `ELASTICSEARCH_NODE`.
- [ ] Sau backfill: so khớp count Postgres vs `GET /messages/_count` (xấp xỉ; chấp nhận lệch nhỏ nếu đang ghi realtime).

```bash
# Ví dụ kiểm tra
curl -s "$ELASTICSEARCH_NODE/messages/_count"
```

**Xong → báo:** count ES ≈ count message Postgres.

---

## Bước 8 — (Optional) Xóa / sửa tin

Hiện model chưa có soft-delete / edit message. Khi có:

- [ ] Publish event `message.deleted` / `message.updated`.
- [ ] Search consumer: `delete` hoặc `update` document theo `messageId`.
- [ ] Không chỉ xóa Postgres mà quên ES (tránh “ghost hit”).

---

## Bước 9 — Frontend (sau khi API sẵn)

- [x] Ô search trong room (`MessageSearchDialog` trên header `RoomView`)
- [x] Gọi REST `GET /api/chat/rooms/:roomId/messages/search` (BFF → chat-service)
- [x] Debounce ~350ms; highlight `<em>` từ ES
- [x] Empty / error / loading (kể cả 503 khi ES down)
- [ ] (Optional) Click hit → scroll tới message trong `MessageList`

---

## Bước 10 — Observability & vận hành

- [ ] Metric: index latency, search latency, DLQ depth, bulk error rate.
- [ ] Log correlation: `messageId` trên mọi đường index/search.
- [ ] Alert khi ES cluster red / indexer restart loop.
- [ ] Document runbook: recreate index + re-backfill.
- [ ] Không bật profile `search` trên VPS nhỏ; prod chỉ trỏ managed URL + dùng **Kibana Cloud** để debug (không container Kibana trên Lightsail).
- [ ] (Optional) Dashboard Discover theo `roomId` để quan sát indexer khi học — không thay monitoring app.

---

## Checklist env / compose

| Biến | Môi trường | Mô tả |
|------|------------|--------|
| `ELASTICSEARCH_NODE` | local + prod | URL node ES |
| `ELASTICSEARCH_API_KEY` | prod (nếu dùng) | Auth Elastic Cloud |
| `ELASTICSEARCH_USERNAME` / `PASSWORD` | tùy chọn | Basic auth |
| Profile Compose `search` | local | ES **+ Kibana** trên máy dev |
| Kibana URL | local `http://localhost:5601` / prod = Kibana Cloud | Chỉ ops; không bắt buộc trong Nest env |

Cập nhật `backend/DEPLOY.md` / `docs/DEPLOY-STEPS.md` khi bật search trên prod (Elastic Cloud ES + Kibana + env + smoke).

---

## Lộ trình học → prod (tóm tắt)

```
1. Local ES + Kibana (profile search)   ← cluster, Dev Tools, Discover
2. Mapping + index messages             ← PUT mapping trong Kibana hoặc bootstrap
3. Queue chat.search.queue + indexer    ← event-driven; xem doc trên Discover
4. Search API + membership
5. Backfill Postgres → ES               ← đối chiếu count trên Index Management
6. (Optional) UI search trên Next.js
7. Elastic Cloud (ES + Kibana) + env VPS
8. Deploy apps (--profile apps) + smoke API; debug prod bằng Kibana Cloud
```

Không cần đợi “học xong hết” mới tạo Elastic Cloud — có thể tạo trial sớm rồi trỏ staging/prod khi API ổn local.

---

## Smoke test (tóm tắt)

```bash
# 1) ES sống
curl -s "$ELASTICSEARCH_NODE/_cluster/health?pretty"

# 1b) Kibana local
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:5601/api/status
# hoặc mở http://localhost:5601 → Dev Tools: GET _cluster/health

# 2) Gửi tin (qua API / WS như flow hiện tại) → chờ consumer
# 3) Document (curl hoặc Kibana Discover)
curl -s "$ELASTICSEARCH_NODE/messages/_doc/<messageId>?pretty"

# 4) Search API (thay token + roomId)
curl -s -H "Authorization: Bearer $TOKEN" \
  "https://api.example/rooms/$ROOM_ID/messages/search?q=hello"
```

Kỳ vọng: ES health `green`/`yellow`; Kibana available; document có `content`; API trả hit đúng room + 403 nếu không phải member.

---

## Pitfalls

| Vấn đề | Cách tránh |
|--------|------------|
| ES/Kibana trên Lightsail 2 GB | Managed Elastic Cloud; local chỉ profile `search` trên máy dev |
| Kibana lệch version với ES | Cùng tag (vd. cả hai `8.15.0`) |
| Public Kibana qua Caddy | Chỉ localhost / Kibana Cloud login — không route ra user chat |
| RAM laptop thiếu (ES+Kibana) | Tăng Docker memory; hoặc tạm tắt Kibana khi chỉ code Nest |
| Search không check membership | Luôn `terms` filter `roomId` + assert DB |
| Index sync trong `sendMessage` | Chỉ publish RabbitMQ; indexer async |
| Duplicate index khi retry | `_id = messageId` + upsert |
| Chỉ index tin mới | Chạy backfill Bước 7 |
| Analyzer tiếng Việt kém | Sau này ICU/custom; MVP: `standard` + `asciifolding` |

---

## Thứ tự PR đề xuất (học từng lớp, vẫn ship prod)

1. Compose profile `search` (**elasticsearch + kibana**) + env + contracts queue — **học local**  
2. Indexer consumer + mapping bootstrap  
3. Search API + membership  
4. Backfill script  
5. Frontend search UI (có thể sau)  
6. **Prod:** Elastic Cloud (ES + Kibana) + env VPS + cập nhật `DEPLOY-STEPS` + deploy apps + smoke  
7. (Optional) user/room search  

Mỗi PR nên tự smoke được: local trước (kèm Kibana Dev Tools); PR 6 mới đụng prod.

---

## Tham chiếu trong repo

| Thành phần | Path |
|------------|------|
| Publish `message.created` | `backend/apps/chat-service/src/chat/chat.service.ts` |
| Event types | `backend/packages/contracts/src/events.ts` |
| Routing / queues | `backend/packages/contracts/src/rabbitmq.ts` |
| Consumer mẫu | `backend/apps/notification-service`, `analytics-service` |
| Schema Message / RoomMember | `backend/apps/chat-service/prisma/schema.prisma` |
| Deploy checklist | `docs/DEPLOY-STEPS.md`, `backend/DEPLOY.md` |
| Message flow (FE) | `frontend/docs/frontend/flows/message-flow.md` |
