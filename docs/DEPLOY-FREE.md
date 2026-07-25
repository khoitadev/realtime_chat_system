# Deploy free (không K8s) — Realtime Chat System

Stack này cần process dài hạn (WebSocket, RabbitMQ consumer, Redis). PaaS free kiểu “sleep sau 15 phút” (Render free web, v.v.) **không phù hợp**.

## Free được không?

| Cách | Free? | Ghi chú |
|------|-------|---------|
| **Oracle Cloud Always Free** + Docker Compose | Có (Always Free) | ~2 OCPU / 12 GB ARM (mức 2026). Đủ full stack, free lâu dài. |
| **AWS EC2 / Lightsail** + Compose | Free hạn chế / rẻ | Xem [AWS](#aws-ec2--lightsail) bên dưới. `t3.micro` (1 GB) **không đủ** full stack. |
| Vercel (chỉ frontend) | Có | FE free; BE vẫn cần VM. |
| Railway / Fly / Render free | Hạn chế | Credit hết hoặc sleep → WS chết. |
| Neon / Upstash / CloudAMQP free | Có (từng phần) | Chỉ thay DB/Redis/MQ; vẫn cần chỗ chạy 5 Nest app. |

**Kết luận:** không cần K8s. Một VM + Compose trong repo là đủ. Oracle = free dài hạn; AWS = quen thuộc hơn nhưng Free Tier/micro thường **thiếu RAM**.

---

## Managed infra (Aiven + Redis Cloud + CloudAMQP) — khuyến nghị nếu tách DB/cache/queue

Bạn **không** cần chạy Postgres/Redis/RabbitMQ trên VPS. VPS chỉ còn: **5 Nest apps + frontend + Caddy** → RAM thấp hơn rõ.

### Dịch vụ gợi ý (hobby / demo)

| Thành phần | Dịch vụ | Plan gợi ý | Giá |
|------------|---------|------------|-----|
| Postgres | **Aiven for PostgreSQL** | Free (học) hoặc **Developer ~$5** (always-on) | $0 hoặc ~$5 |
| Redis | **Redis Cloud** | Essentials **30 MB free** | $0 |
| RabbitMQ | **CloudAMQP** | **Little Lemur** free | $0 |
| App VM | Hetzner / Lightsail | **2 GB** thường đủ khi đã tách infra | ~$6–12 |

### Chi phí “đủ dùng” với model này

| Gói | Thành phần | Tổng ~ |
|-----|------------|--------|
| **Rẻ nhất (demo)** | Aiven Free + Redis free + CloudAMQP free + VPS ~$6 | **~$6/tháng** |
| **Ổn hơn** | Aiven Developer **$5** (không bị power-off vì idle) + Redis/AMQP free + VPS ~$6–12 | **~$11–17/tháng** |
| All-in-one VPS (infra trong Docker) | Chỉ VPS 4 GB | **~$6–8** (đã mô tả ở trên) |

Aiven Free: 1 GB RAM / 1 GB disk / **`max_connections = 20`**, có thể **power off khi ít dùng**. Demo thỉnh thoảng → Free OK; muốn luôn bật → Developer $5.

### Quan trọng với repo này

1. **3 database** (`auth_db`, `chat_db`, `analytics_db`) trên **một** instance Aiven (Free chỉ cho **1** service Postgres/org). Tạo thêm DB sau khi có connection:

```sql
CREATE DATABASE auth_db;
CREATE DATABASE chat_db;
CREATE DATABASE analytics_db;
```

2. Connection string có SSL, ví dụ:

```env
AUTH_DATABASE_URL=postgresql://avnadmin:PASSWORD@HOST:PORT/auth_db?sslmode=require&connection_limit=3
CHAT_DATABASE_URL=postgresql://avnadmin:PASSWORD@HOST:PORT/chat_db?sslmode=require&connection_limit=3
ANALYTICS_DATABASE_URL=postgresql://avnadmin:PASSWORD@HOST:PORT/analytics_db?sslmode=require&connection_limit=3
REDIS_URL=rediss://default:PASSWORD@HOST:PORT
RABBITMQ_URL=amqps://USER:PASSWORD@HOST/VHOST
```

`connection_limit=3` (hoặc 2) trên mỗi URL — tránh vượt **20 connections** của Aiven Free (auth + chat + analytics đều dùng Prisma).

3. Redis Cloud free: ~**30 connections**, **100 ops/s**, 30 MB — đủ presence/demo, không phải traffic lớn.

4. CloudAMQP Little Lemur: ~**20 connections**, 1M messages/tháng — đủ notification/analytics consumer khi ít user. Nest mở nhiều connection → theo dõi tab Connections trên CloudAMQP.

5. Trên VPS: **không** `docker compose up` postgres/redis/rabbitmq. Chỉ chạy profile `apps` (+ `edge`), với `.env` trỏ URL cloud. Compose hiện vẫn khai báo `depends_on: postgres` cho một số service — nếu Postgres local không chạy, dùng một trong hai cách:
   - Chạy app bằng `pnpm`/`node` trên VPS (đơn giản với managed), hoặc
   - Override Compose (bỏ `depends_on` infra) — có thể bổ sung file override khi bạn chốt deploy.

6. Migrate:

```bash
# Từ backend/ với .env đã trỏ Aiven
npx pnpm@9.15.0 prisma:deploy
```

(Không cần `docker-migrate.sh` trừ khi vẫn dùng Postgres trong Docker.)

### So với “all Docker trên 1 VPS”

| | All-in-one VPS | Managed (Aiven/Redis/AMQP) |
|--|----------------|----------------------------|
| Ops DB/queue | Tự backup, tự update | Nhà cung cấp lo |
| RAM VPS | Cần ~4 GB | ~**2 GB** thường đủ |
| Độ phức tạp | Ít tài khoản | Nhiều dashboard / URL / SSL |
| Rủi ro free tier | Ít | Aiven Free sleep; Redis/AMQP limit connection |

---

## Frontend ở đâu?

Frontend là **Next.js** (BFF cookies + Socket.IO client). Có 2 hướng chính:

### A) Vercel (khuyến nghị khi đã tách managed BE) — **$0**

- Deploy từ thư mục `frontend/` (Root Directory = `frontend`).
- Framework Preset: Next.js. Build: `pnpm build` / Install: `pnpm install`.
- Env trên Vercel (Production):

```env
NEXT_PUBLIC_GATEWAY_URL=https://api.khoita.io.vn
NEXT_PUBLIC_CHAT_API_URL=https://api.khoita.io.vn
NEXT_PUBLIC_WS_URL=https://api.khoita.io.vn
GATEWAY_URL=https://api.khoita.io.vn
CHAT_API_URL=https://api.khoita.io.vn
```

Caddy trên VPS phải tách path: `/rooms*` `/messages*` → chat-service; còn lại → gateway (xem `backend/infrastructure/caddy/Caddyfile`).

- `NEXT_PUBLIC_*` = browser (WS + public). `GATEWAY_URL` / `CHAT_API_URL` = server Route Handlers gọi BE.
- Gateway public phải HTTPS; cookie auth dùng `Secure` khi `NODE_ENV=production` (Vercel luôn production).
- Domain: dùng `*.vercel.app` miễn phí, hoặc gắn custom domain. BE có thể `api.yourdomain.com` trên VPS/Caddy.
- **VPS lúc này chỉ cần 5 Nest + Caddy (hoặc chỉ mở port gateway)** — tiết kiệm RAM hơn khi không chạy container Next.

Lưu ý: rebuild trên Vercel mỗi lần đổi `NEXT_PUBLIC_*` (bake vào client bundle).

### B) Cùng VPS với backend — **$0 thêm** (đã tính trong VPS)

- Compose service `frontend` + Caddy (`profile edge`) như mục Deploy.
- Một domain: `https://app...` → Next, `https://api...` → gateway.
- Đơn giản hơn (một chỗ), nhưng VPS nặng hơn (~thêm 150–400 MB RAM cho Next).

### Không nên

- Static export / chỉ CDN: mất Route Handlers `/api/auth/*`, `/api/chat/*` (BFF + httpOnly cookies).
- Host FE HTTP thuần khi production: cookie `Secure` không gửi được.

### Gợi ý chốt

| Mục tiêu | Frontend |
|----------|----------|
| Rẻ + tách managed DB/Redis/MQ | **Vercel free** + VPS chỉ BE |
| Ít tài khoản, all-in-one | FE trên **cùng VPS** (Compose) |

---

## Ngân sách ~$5/tháng (khuyến nghị)

Full stack (Postgres + Redis + RabbitMQ + 5 Nest + Next + Caddy) cần **khoảng ≥ 2 GB RAM**, tốt nhất **4 GB**.

| Nền tảng | Plan gần ~$5 | RAM | Đủ chạy? | Ghi chú |
|----------|--------------|-----|----------|---------|
| **Hetzner Cloud** | CX23 (~€5.5 ≈ **$6**) | **4 GB** | **Có — chọn này** | Giá/RAM tốt nhất gần budget |
| Contabo / tương tự EU VPS | ~$5–6 | 4–8 GB | Có | Rẻ; support/network kém hơn Hetzner một chút |
| Oracle Always Free | **$0** | tới 12 GB | Có | Nếu xin được VM |
| AWS Lightsail | **$5** | 0.5 GB | Không | Nano — bỏ |
| AWS Lightsail | **$7** | 1 GB | Không | OOM gần như chắc |
| AWS Lightsail | **$12** | 2 GB | Chật | Chỉ khi **bắt buộc** ở AWS + thêm swap |
| AWS Lightsail | **$24** | 4 GB | Có | Vượt budget ~$5 rõ |
| AWS EC2 `t4g.small` 24/7 | ~$12 | 2 GB | Chật | Rẻ hơn x86; vẫn > $5 nếu chạy cả tháng |

**Chốt thực tế với ~$5–6:** dùng **Hetzner CX23 (4 GB)** + Docker Compose (cùng bước như mục Deploy bên dưới). Giữ tài khoản AWS cho dịch vụ khác / sau này học EKS.

**Nếu nhất định AWS và ~$5 trung bình/tháng:** máy **Lightsail $12 (2 GB)** hoặc EC2 `t4g.small`, **Stop** khi không demo (chỉ trả disk). Ví dụ chạy ~10–12 ngày/tháng ≈ gần $5 compute + disk vài $. Không ổn định bằng Hetzner luôn-on 4 GB.

Không dùng ngân sách này cho RDS + ElastiCache + MQ riêng.

---

## AWS (EC2 / Lightsail)

Bạn đã có tài khoản AWS → dùng **cùng Docker Compose**, không cần ECS/EKS/RDS lúc này.

### Chọn máy

| Option | RAM | Có chạy full stack? | Chi phí roughly |
|--------|-----|---------------------|-----------------|
| Lightsail **$5** (0.5 GB) / **$7** (1 GB) | ≤ 1 GB | **Không** | Đúng ~$5 nhưng **không đủ RAM** |
| EC2 `t3.micro` / `t2.micro` | 1 GB | **Không** (OOM) | Free Tier (nếu còn) nhưng vô dụng cho stack này |
| Lightsail **$12** / EC2 `t3.small` / `t4g.small` | 2 GB | Chật (+ nên bật swap 2 GB) | ~$12/tháng nếu luôn bật |
| Lightsail **$24** / EC2 `t3.medium` / `t4g.medium` | 4 GB | **Ổn** | ~$24–30/tháng — trên budget $5 |

**Trên AWS với budget thấp:** ưu tiên Lightsail **$12 (2 GB)** + swap, hoặc stop/start để hạ trung bình tháng. Muốn luôn-on ổn định ~$5–6 → **Hetzner 4 GB** (mục trên).

Tránh lúc đầu: EKS, ECS Fargate, RDS + ElastiCache + Amazon MQ (đắt và phức tạp hơn Compose trên 1 VM).

### Bước nhanh (EC2)

1. Region gần bạn (ví dụ `ap-southeast-1` Singapore).
2. Launch Ubuntu 24.04, type **`t3.medium`** (hoặc `t4g.medium` nếu AMI ARM).
3. Storage gp3 ≥ **30 GB** (build image Docker cần disk).
4. Security Group inbound:
   - `22` (SSH — chỉ IP bạn nếu được)
   - `80`, `443` (Caddy)
5. Elastic IP (optional) để IP không đổi khi stop/start.
6. SSH vào máy → cài Docker (như mục [Chuẩn bị](#chuẩn-bị-máy-bạn) bên dưới) → clone repo → làm mục [Deploy trên VM](#deploy-trên-vm).

```bash
# Sau khi SSH
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker $USER
# logout/login SSH, rồi:
git clone <your-repo-url> realtime-chat-system
cd realtime-chat-system/backend
cp .env.example .env
# sửa JWT_SECRET, passwords, DOMAIN, NEXT_PUBLIC_*
docker compose --profile apps --profile edge up -d --build
bash scripts/docker-migrate.sh
```

### Bước nhanh (Lightsail)

1. Lightsail → Create instance → Linux/Unix → **Ubuntu**.
2. Plan: **$12 (2 GB)** tối thiểu nếu budget AWS; **$24 (4 GB)** nếu chấp nhận chi hơn.
3. Networking: mở HTTPS (443), HTTP (80), SSH.
4. Attach static IP.
5. SSH → Docker + Compose như trên. Với 2 GB, nên thêm swap 2 GB trước khi `compose up`.

### Domain + HTTPS trên AWS

Giống Oracle: [DuckDNS](https://www.duckdns.org/) trỏ A record về Elastic IP / Lightsail static IP, set `DOMAIN` + `NEXT_PUBLIC_*` HTTPS trong `.env`, bật profile `edge` (Caddy).

Hoặc Route 53 (có phí hosted zone) nếu đã có domain trả phí.

### Tắt máy khi không dùng (tiết kiệm)

```bash
# Trên VM: dừng container
docker compose --profile apps --profile edge down

# Console AWS: Stop instance (EBS disk vẫn tính phí nhỏ)
# Start lại khi học / demo
```

Stop EC2 ≠ $0 (disk + Elastic IP nếu không gắn instance có thể phát sinh). Xóa instance + volume nếu muốn về gần $0.

---

## Chuẩn bị (máy bạn) — Oracle Always Free

1. Tài khoản [Oracle Cloud Free Tier](https://www.oracle.com/cloud/free/)
2. Tạo VM **Ampere A1** (ARM), Ubuntu 22.04/24.04, trong hạn Always Free (ví dụ **2 OCPU / 12 GB**)
3. Security List / NSG mở inbound: **22, 80, 443** (và tạm **3000, 3005** nếu chưa dùng Caddy)
4. Domain free: [DuckDNS](https://www.duckdns.org/) trỏ A record về public IP VM (cần HTTPS để cookie auth `Secure` hoạt động)
5. Trên VM: Docker + Compose plugin

```bash
# Ubuntu — Docker chính thức
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker $USER
# đăng nhập lại SSH sau khi usermod
```

---

## Deploy trên VM

```bash
git clone <your-repo-url> realtime-chat-system
cd realtime-chat-system/backend
cp .env.example .env
```

Sửa `.env` (bắt buộc):

```env
NODE_ENV=production
JWT_SECRET=<chuỗi dài ngẫu nhiên>
POSTGRES_PASSWORD=<mạnh>
RABBITMQ_PASSWORD=<mạnh>

# Public URLs (trùng domain DuckDNS)
DOMAIN=yourname.duckdns.org
NEXT_PUBLIC_GATEWAY_URL=https://api.yourname.duckdns.org
NEXT_PUBLIC_CHAT_API_URL=https://api.yourname.duckdns.org
NEXT_PUBLIC_WS_URL=https://api.yourname.duckdns.org
```

> Compose override URL nội bộ (`http://auth-service:3001`, `postgres:5432`, …). Các `*_DATABASE_URL` dùng `localhost:5433` chỉ cho migrate từ **host**; app trong container dùng env override sẵn.

### Build & chạy (apps + HTTPS edge)

```bash
cd backend
docker compose --profile apps --profile edge up -d --build
```

- `apps` = 5 Nest services (+ infra local nếu không dùng managed override)
- `edge` = Caddy (80/443) → gateway (`API_HOST`)
- `frontend` = Next.js Docker (tuỳ chọn; production khuyến nghị Vercel)

### Migrate DB

Đợi Postgres healthy:

```bash
bash scripts/docker-migrate.sh
```

Script nối vào mạng Compose và chạy `prisma:deploy` cho 3 DB.
### Kiểm tra

1. `https://yourname.duckdns.org` — UI  
2. `https://api.yourname.duckdns.org/health` — gateway  
3. Đăng ký 2 user, tạo room, chat realtime  

```bash
docker compose --profile apps --profile edge ps
docker compose logs -f gateway frontend caddy
```

### Tắt / tiết kiệm (VM Always Free thì có thể để chạy)

```bash
docker compose --profile apps --profile edge down
# Giữ volume DB:
# docker compose down   # không xóa volume trừ khi thêm -v
```

---

## Không có domain?

Cookie auth bật `Secure` khi `NODE_ENV=production` → trình duyệt **không** gửi cookie qua HTTP thuần. Cần HTTPS (DuckDNS + Caddy) hoặc chỉ test API bằng token (không đủ cho UI production).

Lab tạm: mở `3005`/`3000` trên IP và dùng HTTP **chỉ khi** chấp nhận chỉnh cookie / không dùng luồng cookie UI — không khuyến nghị.

---

## Tài nguyên VM chật (2 OCPU / 12 GB)

- Đủ cho demo cá nhân nếu giới hạn RAM container (Postgres + 5 Node + Redis + RabbitMQ + Next ≈ vài GB).  
- Nếu OOM: tắt `analytics-service` / observability; giảm `shared_buffers` Postgres; không chạy thêm stack khác trên cùng VM.  
- Image build trên ARM (Ampere): `node:20-alpine` hỗ trợ arm64 — build trực tiếp trên VM.

---

## Lệnh tắt nhanh

| Mục tiêu | Lệnh |
|----------|------|
| Full stack + HTTPS | `docker compose --profile apps --profile edge up -d --build` |
| Chỉ backend apps (không Caddy, không FE) | `docker compose --profile apps up -d --build` |
| Thêm FE Docker (tuỳ chọn) | thêm `--profile frontend` |
| Chỉ infra local | `docker compose up -d postgres redis rabbitmq` |
| Dừng | `docker compose --profile apps --profile edge down` |

Chi tiết kiến trúc local: [backend/README.md](../backend/README.md).
