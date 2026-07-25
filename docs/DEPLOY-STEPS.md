# Deploy từng bước — checklist

Kiến trúc mục tiêu:

```
Vercel (frontend, $0)
    → VPS: gateway + auth + chat + notification + analytics (+ Caddy)
         → Aiven PostgreSQL (3 DB)
         → Redis Cloud
         → CloudAMQP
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

- [ ] Import GitHub repo, Root Directory = `frontend`
- [ ] Set env `NEXT_PUBLIC_*`, `GATEWAY_URL`, `CHAT_API_URL`
- [ ] Deploy → test đăng ký / chat 2 tab

---

## Bước 8 — Smoke test

- [ ] Register 2 user
- [ ] Tạo room, join, gửi tin realtime
- [ ] Refresh vẫn login (cookie)
