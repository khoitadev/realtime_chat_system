# Real-time Chat & Notification Gateway — Backend

Production-style microservice backend: realtime chat, WebSocket gateway, notification system, RabbitMQ async processing, Redis cache, PostgreSQL (Prisma).

## Architecture

```
Client → Gateway (HTTP + WebSocket)
           ├── Auth Service
           ├── Chat Service → RabbitMQ → Notification / Analytics
           └── Redis (online, adapter, cache)
```

## Tài liệu source

Chi tiết từng hàm, nơi gọi, luồng phối hợp giữa microservice: **[docs/SOURCE_GUIDE.md](docs/SOURCE_GUIDE.md)**.

## Quick Start (lần đầu)

> **Windows:** Đọc [docs/troubleshooting/local-dev-windows.md](docs/troubleshooting/local-dev-windows.md) nếu gặp lỗi — tài liệu gom tất cả case đã xử lý khi setup.

### 1. Prerequisites

- Node.js 20+
- Docker Desktop (đang chạy)
- pnpm qua `npx` (không cần cài global / Corepack):

```bash
# Từ root repo — ngắn nhất, không cần corepack:
npm run setup
npm run dev:all

# Hoặc từ backend/:
npx pnpm@9.15.0 setup
```

**Corepack** (`corepack enable`) chỉ để gõ `pnpm` trực tiếp — **không bắt buộc**. Trên Windows hay lỗi `EPERM` vì thiếu quyền ghi `C:\Program Files\nodejs\` → **bỏ qua Corepack**, dùng `npm run` hoặc `npx pnpm@9.15.0` ở trên.

### 2. Environment

```bash
cd backend
cp .env.example .env
```

**Quan trọng:** Postgres Docker dùng **port host `5433`** (tránh xung đột Postgres cài sẵn trên Windows port `5432`). File `.env.example` đã cấu hình sẵn — không đổi về `5432` trừ khi bạn chắc không có Postgres local.

### 3. Infrastructure

```bash
docker compose up -d postgres redis rabbitmq
docker compose ps
```

Expected: `healthy` cho cả 3 service.

### 4. Database migrations

**Luôn chạy từ thư mục `backend/`** — không `cd apps/auth-service` rồi gọi `prisma` trực tiếp:

```bash
npx pnpm@9.15.0 prisma:deploy
```

### 5. Generate Prisma clients

**Một lần** sau clone, hoặc khi sửa `schema.prisma`:

```bash
npx pnpm@9.15.0 prisma:generate
```

Client nằm tại `apps/<service>/generated/prisma` (auth, chat, analytics).

**Không** chạy generate khi các service `dev:*` đang bật (Windows `EPERM` trên `query_engine-windows.dll.node`).

### 6. Install & build

```bash
npx pnpm@9.15.0 install
npx pnpm@9.15.0 --filter @pkg/contracts build
npx pnpm@9.15.0 --filter @pkg/config build
npx pnpm@9.15.0 --filter @pkg/common build
npx pnpm@9.15.0 -r run build
```

### 7. Run services

**Mỗi service một terminal** — không chạy trùng cùng lệnh hai lần:

```bash
npx pnpm@9.15.0 dev:auth
npx pnpm@9.15.0 dev:chat
npx pnpm@9.15.0 dev:notification
npx pnpm@9.15.0 dev:analytics
npx pnpm@9.15.0 dev:gateway
```

Script `dev` tự `nest build` rồi `nest start --watch` — tránh lỗi `Cannot find module dist/main`.

---

## Lần chạy sau (hàng ngày)

```bash
cd backend
docker compose up -d postgres redis rabbitmq

# Terminal 1..5
npx pnpm@9.15.0 dev:auth
npx pnpm@9.15.0 dev:chat
# ...
```

Chỉ cần `prisma:generate` / `prisma:deploy` khi đổi schema hoặc DB mới.

---

## Port Map

| Service | Port (host) |
|---------|-------------|
| gateway | 3000 |
| auth-service | 3001 |
| chat-service | 3002 |
| notification-service | 3003 |
| analytics-service | 3004 |
| PostgreSQL (Docker) | **5433** |
| Redis | 6379 |
| RabbitMQ AMQP | 5672 |
| RabbitMQ UI | 15672 |

---

## Lệnh ngắn (không cần Corepack)

Từ **root repo** (`realtime-chat-system/`):

```bash
npm run setup
npm run infra:up
npm run dev:all
npm run dev:stop
```

Từ **`backend/`**:

```bash
npx pnpm@9.15.0 setup
npx pnpm@9.15.0 dev:all
```

---

## Bash scripts (Git Bash / WSL)

Chạy từ thư mục `backend/`:

| Lệnh | Mô tả |
|------|--------|
| `bash scripts/setup.sh` | Lần đầu: docker + migrate + generate + build |
| `bash scripts/infra-up.sh` | Chỉ bật Postgres, Redis, RabbitMQ |
| `bash scripts/dev-all.sh` | Chạy **5 service** nền (log trong `logs/`) |
| `bash scripts/dev-stop.sh` | Tắt các service từ `dev-all.sh` |
| `bash scripts/dev-one.sh auth` | Một service foreground (debug) |

Hoặc qua pnpm (từ `backend/` hoặc root repo):

```bash
pnpm setup
pnpm infra:up
pnpm dev:all
pnpm dev:stop
```

Xem log:

```bash
# Chỉ gateway (file = tên service)
tail -f logs/gateway.log

# Tất cả service, mỗi dòng có prefix [auth] [gateway] ...
pnpm logs
# hoặc: bash scripts/logs-tail.sh
```

**Windows:** Cần **Git Bash** hoặc WSL — PowerShell CMD không chạy `.sh` trực tiếp.

## Scripts pnpm thường dùng

| Script | Mô tả |
|--------|--------|
| `npx pnpm@9.15.0 prisma:deploy` | Migrate cả 3 DB (load `.env`) |
| `npx pnpm@9.15.0 prisma:generate` | Generate Prisma client cả 3 service |
| `npx pnpm@9.15.0 dev:gateway` | Gateway + WebSocket (một terminal) |
| `npx pnpm@9.15.0 docker:infra` | Chỉ Postgres + Redis + RabbitMQ |

---

## Troubleshooting nhanh

| Lỗi | Xử lý |
|-----|--------|
| `AUTH_DATABASE_URL` not found | Chạy `prisma:deploy` từ `backend/`, không từ `apps/*` |
| `P1000` Postgres auth | Dùng port **5433** trong `.env` |
| `EPERM` prisma generate | Tắt tất cả `dev:*`, chạy lại `prisma:generate` |
| `dist/main` not found | `pnpm --filter @app/<service> build` rồi `dev:*` lại |
| `EADDRINUSE` | `netstat -ano \| findstr ":3001"` → `taskkill //PID <id> //F` |
| TS `message` not on Prisma | `prisma:generate` |

Chi tiết: [docs/troubleshooting/local-dev-windows.md](docs/troubleshooting/local-dev-windows.md)

---

## API Examples

### Register (qua gateway)

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'
```

### Login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'
```

### Health

```bash
curl http://localhost:3001/health
curl http://localhost:3000/health
```

## Test chat end-to-end

Hướng dẫn đầy đủ: [docs/phases/phase-4/testing.md](docs/phases/phase-4/testing.md)

1. Login lấy `accessToken`
2. `POST http://localhost:3002/rooms` (Bearer token) → `roomId`
3. WebSocket `http://localhost:3000/chat` → `room.join` → `message.send`
4. User thứ 2 login + join room để thấy `message.new`

## WebSocket (Socket.IO)

Namespace: `/chat` — URL đầy đủ `http://localhost:3000/chat`

```javascript
import { io } from 'socket.io-client';
const socket = io('http://localhost:3000/chat', {
  auth: { token: '<accessToken>' },
});
socket.on('connected', (data) => console.log(data));
socket.emit('room.join', { roomId: '<uuid>' });
socket.emit('message.send', { roomId: '<uuid>', content: 'hello' });
socket.on('message.new', (msg) => console.log(msg));
```

## Docker

```bash
# Chỉ Nest apps (không build frontend)
docker compose --profile apps up -d --build

# + Caddy HTTPS API (profile edge) — API_HOST / DOMAIN trong .env
docker compose --profile apps --profile edge up -d --build

# (Tuỳ chọn) thêm FE Docker cùng máy
docker compose --profile apps --profile frontend up -d --build
```

Managed VPS (Aiven/Redis/AMQP, không FE):

```bash
docker compose -f docker-compose.yml -f docker-compose.managed.yml \
  --profile apps --profile edge up -d --build
```

Frontend riêng: Vercel, hoặc `cd ../frontend && docker compose up -d --build`.

Deploy: **[DEPLOY.md](./DEPLOY.md)** (A→Z) · [docs/DEPLOY-FREE.md](../docs/DEPLOY-FREE.md) · [docs/DEPLOY-STEPS.md](../docs/DEPLOY-STEPS.md).

## Documentation

| Thư mục | Nội dung |
|---------|----------|
| [docs/phases/phase-1/setup.md](docs/phases/phase-1/setup.md) | Setup chi tiết Phase 1 |
| [docs/phases/phase-1/testing.md](docs/phases/phase-1/testing.md) | Test & verify |
| [docs/troubleshooting/local-dev-windows.md](docs/troubleshooting/local-dev-windows.md) | **Gom lỗi Windows / local dev** |
| [docs/flows/](docs/flows/) | login, message, notification flows |
| [docs/architecture/](docs/architecture/) | system design |

## Monorepo Structure

```
backend/
├── apps/           — gateway, auth, chat, notification, analytics
├── packages/       — contracts, config, common
├── infrastructure/ — Docker, postgres init, rabbitmq
├── docs/
├── .env            — env chung (gitignored)
└── docker-compose.yml
```
