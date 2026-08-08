# Deploy từng bước — checklist

Kiến trúc mục tiêu:

```
Vercel (frontend, $0)
    → VPS: gateway + auth + chat + notification + analytics + search (+ Caddy)
         → Aiven PostgreSQL (3 DB)
         → Redis Cloud
         → CloudAMQP
         → Elastic Cloud (ES + Kibana)  ← search index (không chạy ES trên VPS 2 GB)
```

Đánh dấu `[x]` khi xong. Làm **theo thứ tự**.

---

## Bước 1 — Aiven PostgreSQL

- [x] Tạo account + PostgreSQL Free/Developer + 3 DB (user xác nhận đã xong)

---

## Bước 2 — Redis Cloud

- [x] Redis Cloud 30 MB free + `REDIS_URL` (user xác nhận đã xong)

---

## Bước 3 — CloudAMQP (RabbitMQ)

- [x] CloudAMQP Little Lemur + `RABBITMQ_URL` (user xác nhận đã xong)

---

## Bước 3b — Elastic Cloud (search — khi bật message search)

- [ ] Tạo deployment Elastic Cloud (trial/paid) gần region VPS
- [ ] Lấy `ELASTICSEARCH_NODE` + API key → `.env` trên VPS
- [ ] **Không** `docker compose --profile search` trên Lightsail 2 GB
- [ ] Kibana Cloud chỉ dùng debug (không public qua Caddy)
- [ ] Smoke sau deploy: `GET /rooms/:roomId/messages/search?q=...` với JWT

Xem chi tiết: `docs/ELASTICSEARCH-INTEGRATION.md`.

---

## Bước 4 — VPS (app backend)

- [ ] **AWS Lightsail** (đã chốt): Ubuntu 24.04, **$12 / 2 GB**, **Singapore**
- [ ] Static IP + firewall 22 / 80 / 443
- [ ] SSH + Docker + swap 2 GB

```bash
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker $USER
# logout / login SSH lại
docker --version
docker compose version

sudo fallocate -l 2G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
free -h
```

**Xong → báo:** Static IP + Docker OK.

---

## Bước 5 — Domain (DuckDNS) + DNS

- [ ] https://www.duckdns.org/ → tạo subdomain, ví dụ `mychat` → `mychat.duckdns.org`
- [ ] A record → IP VPS
- [ ] (Optional) subdomain API: Caddy dùng `api.mychat.duckdns.org` — thêm A record cùng IP

**Xong → báo:** `DOMAIN=....duckdns.org`

---

## Trước khi đẩy lên VPS (bắt buộc)

Trên máy dev (Docker Desktop) — **không** iterate Dockerfile trên Lightsail 2 GB:

```bash
cd backend
docker compose -f docker-compose.yml -f docker-compose.managed.yml --profile apps build
```

Chỉ build Nest (`apps`). Frontend không nằm trong profile này (dùng Vercel hoặc `cd frontend && docker compose up`).

Smoke nhanh (JWT ≥ 16 ký tự). Pass = Nest start / map routes; lỗi `ECONNREFUSED` Redis/Rabbit/DB là bình thường khi chưa nối cloud:

```bash
docker run --rm \
  -e JWT_SECRET='change-me-in-production-use-long-random-string' \
  -e AUTH_DATABASE_URL='postgresql://x:x@127.0.0.1:5432/x' \
  -e REDIS_URL='redis://127.0.0.1:6379' \
  -e RABBITMQ_URL='amqp://guest:guest@127.0.0.1:5672' \
  -e AUTH_SERVICE_PORT=3001 \
  backend-auth-service timeout 8 node dist/main.js
```

**Chỉ `git push` / `up --build` trên VPS khi build + smoke local OK** (không còn `Cannot find module` / `prisma generate` fail).

- [ ] Clone repo, tạo `backend/.env` từ template (agent sẽ gửi file mẫu đủ biến)
- [ ] Build & chạy 5 service (+ Caddy)
- [ ] `prisma:deploy`
- [ ] `curl https://api.DOMAIN/health`

---

## Bước 7 — Frontend Vercel

**Trước đó trên VPS:** Caddyfile phải route `/rooms*` + `/messages*` → `chat-service`, còn lại → `gateway` (đã có trong repo). Sau `git pull`:

```bash
cd backend
docker compose -f docker-compose.yml -f docker-compose.managed.yml \
  --profile apps --profile edge up -d --force-recreate caddy
```

Smoke chat path (401/403 OK = tới chat-service; 404 HTML Caddy = route sai):

```bash
curl -sI https://api.khoita.io.vn/rooms | head -5
curl -sI https://api.khoita.io.vn/health | head -5
```

### Vercel

- [ ] [vercel.com](https://vercel.com) → Add New Project → Import GitHub repo
- [ ] **Root Directory** = `frontend` (Edit → chọn `frontend`)
- [ ] Framework: Next.js; Install/Build mặc định (`pnpm` nếu detect được)
- [ ] Environment Variables (Production) — cả 5 key:

```env
NEXT_PUBLIC_GATEWAY_URL=https://api.khoita.io.vn
NEXT_PUBLIC_CHAT_API_URL=https://api.khoita.io.vn
NEXT_PUBLIC_WS_URL=https://api.khoita.io.vn
GATEWAY_URL=https://api.khoita.io.vn
CHAT_API_URL=https://api.khoita.io.vn
```

- [ ] Deploy → mở `*.vercel.app`
- [ ] Đổi `NEXT_PUBLIC_*` sau này → Redeploy (bake vào client)

---

## Bước 8 — Smoke test

- [ ] Register 2 user trên URL Vercel
- [ ] Tạo room, join, gửi tin realtime (2 tab)
- [ ] Refresh vẫn login (cookie)

---

## Bước 9 — CI/CD backend (GHCR + VPS pull)

Push `main` + đổi `backend/**` → workflow **Deploy backend**:

1. Job **Detect** — chỉ service đổi (hoặc **all** nếu `packages/` / lockfile / workflow / `workflow_dispatch`)
2. Job **Build** — build+push GHCR cho service đổi  
3. Job **Retag** — service không đổi: trỏ tag `sha-…` vào `:latest` sẵn có (không build lại)
4. Job **Pull on VPS** → login → ghi `IMAGE_TAG`/`GHCR_PREFIX` vào `.env` → `compose pull` → `up -d --no-build --force-recreate` → smoke `/health` **200** và `/rooms` **401**

Lần đầu / khi chưa có `:latest`: dùng **Actions → Run workflow** (force build all).

Local vẫn dùng `compose --build` (`IMAGE_TAG` mặc định `local`).

CD **ghi đè** `IMAGE_TAG` và `GHCR_PREFIX` trong `backend/.env` mỗi lần deploy để compose luôn trỏ đúng tag vừa build.

### Secrets (Environment **production**)

| Secret | Giá trị |
|--------|---------|
| `VPS_HOST` | Static IP |
| `VPS_USER` | `ubuntu` |
| `VPS_SSH_KEY` | Private key PEM |
| `VPS_BACKEND_PATH` | *(optional)* absolute path tới `backend/` — không dùng `~` |
| `GHCR_TOKEN` | **Bắt buộc nếu package Private.** Classic PAT (`ghp_…`) tick **`read:packages` + `write:packages`**. Dán Environment **production**. |
| `GHCR_USER` | Username GitHub (vd. `khoitadev`) — **bắt buộc** khi private |

### Giữ package Private (PAT)

1. https://github.com/settings/tokens → **Generate new token (classic)** (không dùng Fine-grained).  
2. Note: `ghcr-vps` · Expiration tùy chọn · Tick:
   - **`write:packages`** (kéo theo `read:packages`)
3. Generate → copy `ghp_…` ngay.  
4. Environment production → Update `GHCR_TOKEN` = token đó; `GHCR_USER` = `khoitadev`.  
5. Trên VPS test:
```bash
curl -sH "Authorization: Bearer ghp_XXX" https://api.github.com/user | head
printf '%s' 'ghp_XXX' | docker login ghcr.io -u khoitadev --password-stdin
docker pull ghcr.io/khoitadev/realtime_chat_system/gateway:latest
```
`api.github.com/user` phải trả `"login":"khoitadev"`. Nếu 401 → token sai/hết hạn.  
Fine-grained PAT thường **không** login GHCR được — luôn dùng **classic**.

### Package visibility (một lần)

Sau lần build đầu: Repo → **Packages** → từng image → Package settings → Danger zone / Change visibility → **Public** (đơn giản), **hoặc** giữ Private + bắt buộc `GHCR_TOKEN` trên VPS.

### Một lần trên VPS

1. SSH key Actions trong `authorized_keys`
2. Clone repo; `git fetch origin main` OK
3. `backend/.env` + `backend/certs/ca.pem`

### Frontend

Vercel auto-deploy riêng — không nằm trong workflow này.
