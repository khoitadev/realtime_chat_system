# Login Flow

## Step 1 — User submit form

User gửi email/password từ `/login`.

---

## Step 2 — Next.js Route Handler

`POST /api/auth/login` proxy tới gateway `POST /api/auth/login`.

---

## Step 3 — Set httpOnly cookies

Route Handler set `access_token`, `refresh_token` (httpOnly) và `auth_user` (readable cho UI).

---

## Step 4 — Client state

Zustand `auth.store` hydrate từ `auth_user` cookie.

---

## Step 5 — Protected routes

`middleware.ts` kiểm tra `access_token` → cho phép vào chat shell.

---

## Step 6 — Refresh khi 401

Axios interceptor gọi `POST /api/auth/refresh` → retry request.

---

## Step 7 — WebSocket

Sau login, `SocketProvider` lấy token qua `GET /api/auth/ws-credentials` để handshake Socket.IO.
