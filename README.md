# Realtime Chat System

Monorepo hệ thống chat realtime: microservice backend (NestJS) + web client (Next.js).

## Kiến trúc tổng quan

```
Browser (Next.js :3005)
    │  REST /api/auth/*, /api/chat/*
    │  WebSocket Socket.IO /chat
    ▼
Gateway (:3000)
    ├── Auth Service
    ├── Chat Service ──► RabbitMQ ──► Notification / Analytics
    └── Redis (presence, adapter, cache)
         PostgreSQL (Prisma — auth, chat, analytics)
```

## Cấu trúc repo

| Thư mục | Mô tả |
|---------|--------|
| [`backend/`](backend/) | Gateway, auth, chat, notification, analytics; Docker Compose |
| [`frontend/`](frontend/) | Next.js App Router, TanStack Query, Zustand, Socket.IO client |
| `.husky/` | Git hooks: lint-staged (pre-commit), commitlint, verify (pre-push) |

Chi tiết từng phần: [backend/README.md](backend/README.md) · [frontend/README.md](frontend/README.md)

## Yêu cầu

- **Node.js** 20+
- **Docker Desktop** (Postgres, Redis, RabbitMQ)
- **pnpm** 9.15 — khuyến nghị qua `npx pnpm@9.15.0` hoặc `npm run` tại root (không bắt buộc Corepack)

> **Windows:** Nếu gặp lỗi khi setup, xem [backend/docs/troubleshooting/local-dev-windows.md](backend/docs/troubleshooting/local-dev-windows.md).

## Quick start

### 1. Backend + infra

Từ **root** repo:

```bash
npm run setup      # install, .env, docker infra, migrate, generate, build packages
npm run dev:all    # chạy tất cả microservice (dev)
```

Hoặc từng bước: `npm run infra:up` → `npm run prisma:deploy` → xem [backend/README.md](backend/README.md).

### 2. Frontend

```bash
cd frontend
cp .env.example .env.local
pnpm install
```

Từ root:

```bash
npm run dev:frontend
```

Mở **http://localhost:3005** (frontend). Gateway mặc định **http://localhost:3000**.

### 3. Kiểm tra nhanh

1. Đăng ký 2 tài khoản (2 tab/trình duyệt).
2. User A tạo phòng → chia sẻ Room ID.
3. User B tham gia phòng → gửi tin, kiểm tra realtime.

## Scripts tại root

| Script | Mô tả |
|--------|--------|
| `npm run setup` | Setup backend lần đầu |
| `npm run dev:all` / `dev:stop` | Bật/tắt stack backend dev |
| `npm run dev:frontend` | Next.js dev (:3005) |
| `npm run infra:up` / `infra:down` | Docker Postgres, Redis, RabbitMQ |
| `npm run prisma:deploy` / `prisma:generate` | Prisma migrate & generate |
| `npm run lint` | ESLint (frontend) + `tsc` (backend) |
| `npm run typecheck` | Typecheck cả hai |
| `npm run verify` | lint + typecheck + test (chạy trước push qua Husky) |

## Git hooks (Husky)

- **pre-commit** — `lint-staged` (ESLint frontend, typecheck backend trên file staged)
- **commit-msg** — [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `chore:`, …)
- **pre-push** — `pnpm run verify`

Commit mẫu: `feat(chat): add room invite link`

## Ports mặc định

| Service | Port |
|---------|------|
| Gateway | 3000 |
| Chat service | 3002 |
| Frontend | 3005 |
| Postgres (Docker host) | 5433 |

## Deploy

- Local / VPS Docker (không K8s): [docs/DEPLOY-FREE.md](docs/DEPLOY-FREE.md) — hướng dẫn **free** với Oracle Always Free + Compose.
- **Checklist từng bước (managed + Vercel):** [docs/DEPLOY-STEPS.md](docs/DEPLOY-STEPS.md)
- Backend Docker (chỉ Nest, không FE): `cd backend && docker compose --profile apps up -d --build`
- Frontend: Vercel, hoặc `cd frontend && pnpm dev` / `docker compose up -d --build`
- Backend CD: GitHub Actions build → **GHCR** → VPS `pull` + `up --no-build` — [`.github/workflows/deploy-backend.yml`](.github/workflows/deploy-backend.yml), [docs/DEPLOY-STEPS.md](docs/DEPLOY-STEPS.md) Bước 9
- Hướng dẫn A→Z: [backend/DEPLOY.md](backend/DEPLOY.md) · [frontend/DEPLOY.md](frontend/DEPLOY.md)


## License

Private project.
