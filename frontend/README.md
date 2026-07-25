# Realtime Chat Frontend

Next.js App Router client cho hệ thống realtime chat (gateway + chat-service).

## Prerequisites

- Node.js 20+
- pnpm
- Backend đang chạy: `pnpm dev:all` (từ repo root) + Docker infra

## Setup

```bash
cd frontend
cp .env.example .env.local
pnpm install
pnpm dev
```

Hoặc từ repo root: `pnpm dev:frontend`

## Deploy (production)

Hướng dẫn A→Z: **[DEPLOY.md](./DEPLOY.md)** (Vercel + env + BFF + troubleshooting).


Backend chạy riêng (VPS / Nest local). Từ `frontend/`:

```bash
cp .env.example .env   # NEXT_PUBLIC_* → API host
docker compose up -d --build
```

Production khuyến nghị: **Vercel** (Root Directory = `frontend`), không nhét FE vào compose backend.

## Ports

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3005 (mặc định Next nếu 3000 bận — đặt `-p 3005`) |
| Gateway | http://localhost:3000 |
| Chat API | http://localhost:3002 (proxy qua `/api/chat`) |

Chạy frontend trên port khác nếu gateway chiếm 3000:

```bash
pnpm dev -- -p 3005
```

## Kiến trúc

- **Auth**: httpOnly cookies qua Route Handlers `/api/auth/*`
- **Chat REST**: BFF `/api/chat/*` → chat-service
- **WebSocket**: Socket.IO `/chat` với token từ `/api/auth/ws-credentials`
- **State**: TanStack Query (server state) + Zustand (client/WS/UI)

## Tài liệu

Xem `docs/frontend/phases/` và `docs/frontend/flows/`.

**Hướng dẫn source chi tiết** (hàm, hook, luồng BFF/WS): **[docs/SOURCE_GUIDE.md](docs/SOURCE_GUIDE.md)**.

## Manual E2E

1. Đăng ký 2 user (alice, bob)
2. Alice tạo phòng → copy Room ID
3. Bob tham gia bằng ID
4. Gửi tin — kiểm tra realtime 2 tab

Chi tiết: `docs/frontend/phases/phase-7/testing.md`
