# Deploy Backend — hướng dẫn từ A → Z

Checklist triển khai API Nest (Lightsail + managed infra + Caddy + CI/CD GHCR).  
Đọc **theo thứ tự**. Domain ví dụ: `api.khoita.io.vn` / repo `khoitadev/realtime_chat_system`.

```
Internet → Caddy :443 (api.khoita.io.vn)
              ├─ /rooms* /messages* → chat-service:3002
              └─ còn lại            → gateway:3000
                                       ├─ auth / chat / notification / analytics
                                       └─ Aiven Postgres · Redis Cloud · CloudAMQP
```

Frontend (Vercel) **không** chạy trên VPS — xem [`frontend/DEPLOY.md`](../frontend/DEPLOY.md).

---

## 0. Chuẩn bị trước

- [ ] Repo GitHub đã push code backend
- [ ] Máy local có Docker (để smoke trước khi lên VPS lần đầu)
- [ ] Account: Aiven, Redis Cloud, CloudAMQP, AWS Lightsail, Cloudflare (DNS)

**Quy tắc:** sửa Dockerfile / compose → **build & smoke local trước**, rồi mới push / CD lên VPS 2 GB.

---

## 1. Managed infrastructure

### 1.1 Aiven PostgreSQL

- [ ] Tạo instance PostgreSQL (Singapore nếu gần VPS)
- [ ] Tạo **3 database**: `auth_db`, `chat_db`, `analytics_db`
- [ ] Copy connection string / user / password / host / port
- [ ] Download **CA certificate** → lưu thành `backend/certs/ca.pem` (cần cho TLS Node/`pg`)

URL dạng (điền thật vào `.env` sau):

```text
postgresql://USER:PASSWORD@HOST:PORT/auth_db?sslmode=require&connection_limit=3
```

### 1.2 Redis Cloud

- [ ] Tạo DB free
- [ ] Copy URL từ UI Connect (có thể là `redis://` hoặc `rediss://` — **copy đúng scheme UI cấp**)

### 1.3 CloudAMQP

- [ ] Little Lemur (hoặc gói bạn chọn)
- [ ] Copy `amqps://...` URL

---

## 2. DNS (Cloudflare)

- [ ] Record **A**: `api` → Static IP Lightsail  
- [ ] **DNS only (grey cloud)** — không proxy cam (WebSocket/API ổn hơn; TLS do Caddy)
- [ ] **Không** đổi record root `@` nếu đang dùng Cloudflare Pages cho site khác

Kiểm tra: `nslookup api.khoita.io.vn` trỏ đúng IP VPS.

---

## 3. VPS (AWS Lightsail)

### 3.1 Máy

- [ ] Ubuntu 24.04, **≥ 2 GB RAM**, region gần user (vd. Singapore)
- [ ] Static IP
- [ ] Firewall: **22, 80, 443**

### 3.2 Docker + swap

```bash
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker $USER
# logout / login SSH lại
docker --version && docker compose version

# swap 2 GB
sudo fallocate -l 2G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
free -h
```

### 3.3 Clone repo

```bash
cd ~
git clone git@github.com:khoitadev/realtime_chat_system.git
# hoặc HTTPS + token
cd realtime_chat_system/backend   # hoặc realtime-chat-system — dùng đúng tên thư mục thật
```

Ghi nhớ **path tuyệt đối** (vd. `/home/ubuntu/realtime_chat_system/backend`) cho CI secret `VPS_BACKEND_PATH`.

---

## 4. Cấu hình `.env` trên VPS

```bash
cd ~/…/backend
cp .env.managed.example .env
nano .env
```

Bắt buộc:

| Biến | Ghi chú |
|------|---------|
| `API_HOST` | `api.khoita.io.vn` |
| `JWT_SECRET` | ≥ 16 ký tự |
| `AUTH_DATABASE_URL` / `CHAT_DATABASE_URL` / `ANALYTICS_DATABASE_URL` | Aiven + `sslmode=require` |
| `REDIS_URL` | Đúng scheme từ Redis Cloud UI |
| `RABBITMQ_URL` | CloudAMQP `amqps://…` |
| URL nội bộ `AUTH_SERVICE_URL=http://auth-service:3001` … | Giữ như example |

- [ ] File `certs/ca.pem` có trên VPS (commit trong repo hoặc `scp` lên `backend/certs/ca.pem`)
- [ ] **Không** commit `.env`

---

## 5. Migrate database (một lần / khi có migration mới)

Chạy từ máy **local** (hoặc VPS có Node) với `.env` cùng URL Aiven:

```bash
cd backend
npx pnpm@9.15.0 install
npx pnpm@9.15.0 prisma:deploy
```

**Không** dùng `scripts/docker-migrate.sh` cho Aiven (script đó dành Postgres local).

---

## 6. Chạy stack lần đầu trên VPS

Chỉ Nest + Caddy (không build frontend):

```bash
cd ~/…/backend

docker compose -f docker-compose.yml -f docker-compose.managed.yml \
  --profile apps --profile edge up -d --build
```

- Profile `apps` = 5 Nest  
- Profile `edge` = Caddy  
- Profile `frontend` = **không** bật trên VPS managed  

Kiểm tra:

```bash
docker compose -f docker-compose.yml -f docker-compose.managed.yml \
  --profile apps --profile edge ps

curl -sI https://api.khoita.io.vn/health
# expect 200

curl -sI https://api.khoita.io.vn/rooms
# không được 404 HTML Caddy — auth 401/403 là OK (đã tới chat-service)
```

Cần **6 container Up**: gateway, auth, chat, notification, analytics, caddy.

### Lỗi TLS Aiven thường gặp

```text
self-signed certificate in certificate chain
```

→ thiếu mount `certs/ca.pem` + `NODE_EXTRA_CA_CERTS` (đã có trong `docker-compose.managed.yml`).  
Recreate: `… up -d --force-recreate auth-service chat-service analytics-service`.

### Caddy route

`/rooms*`, `/messages*` → chat-service; còn lại → gateway.  
Sau khi sửa Caddyfile: chỉ cần recreate `caddy` (không rebuild Nest).

---

## 7. CI/CD (GitHub Actions → GHCR → VPS pull)

Workflow: [`.github/workflows/deploy-backend.yml`](../.github/workflows/deploy-backend.yml)

```
push main (backend/**)
  → Detect service đổi
  → Build image đổi → ghcr.io/<owner>/<repo>/<service>:sha-…
  → Retag service không đổi (:latest → sha-…)
  → SSH VPS: git reset → docker login → ghi IMAGE_TAG/GHCR_PREFIX vào .env
    → compose pull → up --no-build --force-recreate
    → smoke /health=200 và /rooms=401
```

### 7.1 Secrets — Environment **production**

Repo → **Settings → Environments → production** (không để trống ở Repository secrets nếu job dùng `environment: production`):

| Secret | Giá trị |
|--------|---------|
| `VPS_HOST` | Static IP |
| `VPS_USER` | `ubuntu` |
| `VPS_SSH_KEY` | Private key PEM đủ block BEGIN/END |
| `VPS_BACKEND_PATH` | Path **tuyệt đối** tới `backend/` — **không** dùng `~` |
| `GHCR_TOKEN` | Classic PAT `ghp_…` với **`write:packages`** (kèm read) |
| `GHCR_USER` | Username GitHub (vd. `khoitadev`) |

Public key tương ứng `VPS_SSH_KEY` phải có trong `~/.ssh/authorized_keys` trên VPS.

### 7.2 Giữ GHCR package **Private**

1. [Tokens (classic)](https://github.com/settings/tokens) — **không** dùng Fine-grained (dễ `denied` với GHCR)  
2. Tick **`write:packages`** → tạo `ghp_…`  
3. Test trên VPS:

```bash
curl -sH "Authorization: Bearer ghp_XXX" https://api.github.com/user
# phải có "login":"khoitadev"

printf '%s' 'ghp_XXX' | docker login ghcr.io -u khoitadev --password-stdin
docker pull ghcr.io/khoitadev/realtime_chat_system/gateway:latest
```

### 7.3 Lần đầu / force build all

Actions → **Deploy backend** → **Run workflow** (khi chưa có tag `:latest` trên GHCR).

### 7.4 Xem CD chạy chưa

- Tab **Actions** → workflow **Deploy backend** (xanh/đỏ)  
- GitHub **không** có UI “pipeline stages” kiểu GitLab — chỉ có workflow + jobs  

Sau deploy:
- `curl -sI https://api.khoita.io.vn/health` → **200**
- `curl -sI https://api.khoita.io.vn/rooms` → **401** (không 404/502 — chứng tỏ chat-service image mới)

### 7.5 VPS phải `git fetch` được

Repo private → VPS cần deploy key / HTTPS token để `git fetch origin main`.

---

## 8. Thao tác thường ngày

| Việc | Lệnh / nơi |
|------|------------|
| Deploy code mới | `git push` `main` (đụng `backend/**`) hoặc Run workflow |
| Chỉ đổi Caddy/compose | Push → CD pull + up; hoặc VPS `git pull` + recreate |
| Xem log | `docker compose … logs --tail=100 auth-service gateway` |
| Dọn stack cũ | `… --profile apps --profile edge --profile frontend down --remove-orphans` |

Local (không CD):

```bash
cd backend
docker compose -f docker-compose.yml -f docker-compose.managed.yml \
  --profile apps build
# smoke: JWT ≥ 16 ký tự, ECONNREFUSED Redis giả = OK nếu Nest start được
```

---

## 9. Troubleshooting nhanh

| Triệu chứng | Nguyên nhân thường gặp |
|-------------|------------------------|
| Chỉ Caddy Up, Nest exit | Thiếu env / module / Prisma — xem `logs auth-service` |
| Login/register 500 + TLS cert chain | Thiếu `ca.pem` / `NODE_EXTRA_CA_CERTS` |
| `curl /health` 502 ngay sau up | Nest chưa ready — đợi / health retry (CD đã retry) |
| CD xanh nhưng `GET /rooms` 404 | Image chat cũ — CD mới force-recreate + smoke 401; kiểm tra Actions log `Config.Image` |
| Actions `missing server host` | Secret không ở Environment production / thiếu `VPS_HOST` |
| `ghcr.io … denied` / pull unauthorized | PAT sai hoặc Fine-grained; tạo lại classic `write:packages` |
| `cd: No such file` trên CD | `VPS_BACKEND_PATH` sai hoặc dùng `~` |
| Build frontend trên VPS | Đừng bật profile `frontend`; managed chỉ `apps` + `edge` |
| Browser gọi `app…/api` không phải `api…` | Đúng (BFF Next) — server Vercel mới gọi `GATEWAY_URL` |

---

## 10. Checklist “đã xong”

- [ ] `https://api.khoita.io.vn/health` → 200  
- [ ] `https://api.khoita.io.vn/rooms` → **401** (không 404/502)  
- [ ] Register/login qua frontend hoạt động  
- [ ] Chat REST (`/rooms`) không 404 Caddy  
- [ ] Actions Deploy backend xanh ít nhất 1 lần  
- [ ] `.env` + SSH key + PAT không commit lên git  

Tài liệu liên quan: [DEPLOY-STEPS.md](../docs/DEPLOY-STEPS.md), [DEPLOY-FREE.md](../docs/DEPLOY-FREE.md).
