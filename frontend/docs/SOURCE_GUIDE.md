# Hướng dẫn source frontend

Tài liệu giải thích **ý nghĩa các hàm/component/hook**, **nơi gọi**, và **cách các lớp phối hợp** trong Next.js client.

> **Đối tượng đọc:** developer cần trace luồng từ UI → BFF `/api/*` → gateway/chat-service → WebSocket.

**Stack:** Next.js 16 App Router, React 19, TanStack Query v5, Zustand v5, Socket.IO client, Axios, Tailwind + shadcn/ui. Dev port **3005**.

---

## Mục lục

1. [Tổng quan kiến trúc](#1-tổng-quan-kiến-trúc)
2. [Cấu trúc thư mục](#2-cấu-trúc-thư-mục)
3. [App Router — routes & layouts](#3-app-router--routes--layouts)
4. [Lớp BFF — Route Handlers `/api/*`](#4-lớp-bff--route-handlers-api)
5. [Auth — cookies, bootstrap, refresh](#5-auth--cookies-bootstrap-refresh)
6. [HTTP client & services](#6-http-client--services)
7. [WebSocket](#7-websocket)
8. [TanStack Query & cache tin nhắn](#8-tanstack-query--cache-tin-nhắn)
9. [Zustand stores](#9-zustand-stores)
10. [Components & màn hình chính](#10-components--màn-hình-chính)
11. [Luồng nghiệp vụ end-to-end](#11-luồng-nghiệp-vụ-end-to-end)
12. [Types](#12-types)
13. [Bảng tra cứu nhanh](#13-bảng-tra-cứu-nhanh)

---

## 1. Tổng quan kiến trúc

Frontend dùng mô hình **BFF (Backend-for-Frontend)**: browser chỉ gọi **same-origin** `/api/*`; token JWT nằm trong **httpOnly cookie**, không lộ ra JavaScript. WebSocket kết nối **trực tiếp** tới gateway (không qua Next.js).

```
┌─────────────────────────────────────────────────────────────┐
│  Browser                                                     │
│  ┌─────────────┐  ┌──────────────┐  ┌─────────────────────┐ │
│  │ Components  │  │ features/    │  │ Zustand stores      │ │
│  │ + pages     │──│ hooks        │──│ auth, rooms, socket │ │
│  └──────┬──────┘  └──────┬───────┘  └─────────────────────┘ │
│         │                │                                   │
│         ▼                ▼                                   │
│  ┌──────────────┐  ┌──────────────┐  ┌─────────────────────┐ │
│  │ apiClient    │  │ Socket.IO    │  │ TanStack Query      │ │
│  │ (Axios)      │  │ /chat        │  │ (messages, profiles)│ │
│  └──────┬───────┘  └──────┬───────┘  └─────────────────────┘ │
└─────────┼─────────────────┼───────────────────────────────────┘
          │                 │
          ▼                 ▼
   Next.js Route Handlers   Gateway WS (:3000/chat)
   /api/auth/*  ──────────► gateway :3000
   /api/chat/*  ──────────► chat-service :3002
   /api/users/* ──────────► gateway :3000
   /api/presence/* ───────► gateway :3000
```

| Lớp | Vai trò |
|-----|---------|
| **`app/`** | Pages, layouts, Route Handlers (BFF) |
| **`features/`** | Hook nghiệp vụ (chat, auth form, profile, websocket global) |
| **`components/`** | UI tái sử dụng (chat shell, message list, dialogs) |
| **`services/`** | API wrappers, socket client, event constants |
| **`stores/`** | State client (auth, rooms, socket status, notifications) |
| **`providers/`** | Bootstrap auth + kết nối socket toàn app |
| **`lib/`** | api-client, cookies, JWT decode, invite URL, display name |

**Provider tree** (`app/providers.tsx`):

```
QueryClientProvider
  └── TooltipProvider
        ├── AuthBootstrap          (hydrate cookie + profile)
        ├── SocketProvider         (WS connect + useGlobalSocketEvents)
        ├── {children}             (pages)
        └── Toaster
```

---

## 2. Cấu trúc thư mục

```
frontend/src/
├── app/
│   ├── layout.tsx              # RootLayout — font, dark theme
│   ├── providers.tsx           # Query + Auth + Socket
│   ├── proxy.ts                # Route guard (cookie access_token)
│   ├── (auth)/                 # /login, /register
│   ├── (chat)/                 # /, /rooms/[id], /join/[id]
│   └── api/                    # BFF Route Handlers
├── components/
│   ├── ui/                     # shadcn (Button, Dialog, …)
│   ├── layout/                 # ChatShell, ConnectionBanner, …
│   ├── chat/                   # MessageList, ChatInput, dialogs
│   ├── auth/                   # AuthCard
│   └── notification/           # NotificationBell
├── features/
│   ├── auth/                   # LoginForm, RegisterForm
│   ├── chat/                   # hooks + message-cache
│   ├── profile/                # useProfileBootstrap, useUserProfiles
│   └── websocket/              # useGlobalSocketEvents
├── services/
│   ├── api/                    # auth.api, chat.api, profile.api
│   └── socket/                 # client, events, handlers
├── stores/                     # 5 Zustand stores
├── providers/                  # auth-bootstrap, socket-provider
├── lib/                        # api-client, auth-cookies, jwt, invite
├── types/                      # auth, chat, profile
└── constants/                  # cookies, env URLs
```

Tài liệu phase chi tiết theo giai đoạn: `docs/frontend/phases/`. Luồng riêng: `docs/frontend/flows/`.

---

## 3. App Router — routes & layouts

### Route groups

| Group | Layout | Routes |
|-------|--------|--------|
| `(auth)` | `AuthLayout` — panel trái logo, phải form | `/login`, `/register` |
| `(chat)` | `ChatLayout` → bọc `ChatShell` | `/`, `/rooms/[roomId]`, `/join/[roomId]` |

### Pages quan trọng

| Route | File | Component | Mô tả |
|-------|------|-----------|-------|
| `/` | `(chat)/page.tsx` | `ChatHomePage` | Empty state — chọn/tạo/tham gia phòng |
| `/rooms/[roomId]` | `rooms/[roomId]/page.tsx` | `RoomPage` → `RoomView` | Màn chat chính |
| `/join/[roomId]` | `join/[roomId]/page.tsx` | `JoinRoomPage` | Auto-join rồi redirect vào phòng |
| `/login` | `(auth)/login/page.tsx` | `LoginForm` | Đăng nhập |
| `/register` | `(auth)/register/page.tsx` | `RegisterForm` | Đăng ký |

**Error / loading boundaries:** `(chat)/loading.tsx`, `(chat)/error.tsx`, `rooms/[roomId]/loading.tsx`, `rooms/[roomId]/error.tsx`.

### Route guard — `src/proxy.ts`

Hàm `proxy(request)` + `config.matcher` — bảo vệ route theo cookie `access_token`:

| Điều kiện | Hành vi |
|-----------|---------|
| Path public (`/api/auth/login`, `/api/auth/register`, `/_next`, …) | Cho qua |
| `/login`, `/register` + đã có token | Redirect `/` |
| Page khác + không có token | Redirect `/login?from=<pathname>` |
| `/api/auth/*` | Luôn cho qua (handler tự xử lý) |
| `/api/*` khác không token | Cho qua (handler trả 401) |

---

## 4. Lớp BFF — Route Handlers `/api/*`

### 4.1 Auth — `app/api/auth/`

**Helpers** — `app/api/auth/_helpers.ts`:

| Hàm | Ý nghĩa | Gọi từ |
|-----|---------|--------|
| `proxyAuth(path, body?)` | POST tới `GATEWAY_URL/api/auth/{path}`; login/register → `setAuthCookies` + trả `{ ...tokens, user }`; logout → `clearAuthCookies` | `login/route`, `register/route`, `logout/route` |
| `refreshTokens()` | Đọc refresh cookie → gateway refresh → cập nhật cookies | `refresh/route.ts`; chat proxy `getBearerToken` |

| Route BFF | Method | Backend | Ghi chú |
|-----------|--------|---------|---------|
| `/api/auth/login` | POST | gateway `/api/auth/login` | `proxyAuth("login")` |
| `/api/auth/register` | POST | gateway `/api/auth/register` | `proxyAuth("register")` |
| `/api/auth/logout` | POST | gateway `/api/auth/logout` | Đọc refresh từ cookie |
| `/api/auth/refresh` | POST | gateway `/api/auth/refresh` | `refreshTokens()` |
| `/api/auth/me` | GET | — (local) | Decode JWT từ cookie; fallback `auth_user` |
| `/api/auth/ws-credentials` | GET | — (local) | Trả `{ token }` cho Socket.IO |

### 4.2 Chat proxy — `app/api/chat/[...path]/route.ts`

Catch-all mirror REST chat-service dưới prefix `/api/chat/`.

| Hàm | Ý nghĩa |
|-----|---------|
| `getBearerToken()` | Lấy `access_token` cookie; hết hạn → refresh server-side → ghi lại cookies |
| `proxyChat(req, segments)` | Forward GET/POST/PATCH tới `CHAT_API_URL/{path}` kèm `Authorization: Bearer` |

**Ví dụ mapping:**

| Client gọi | Backend thật |
|------------|--------------|
| `GET /api/chat/rooms/:id/messages` | `GET :3002/rooms/:id/messages` |
| `POST /api/chat/rooms/:id/messages` | `POST :3002/rooms/:id/messages` |
| `PATCH /api/chat/rooms/:id` | `PATCH :3002/rooms/:id` |

### 4.3 Users & presence

| Route | Method | Backend |
|-------|--------|---------|
| `/api/users/me` | GET, PATCH | gateway `/api/users/me` |
| `/api/users/lookup` | POST | gateway `/api/users/lookup` |
| `/api/presence/[userId]` | GET | gateway `/api/presence/:userId` |

PATCH profile thành công → cập nhật cookie `auth_user` (displayName).

### 4.4 Biến môi trường — `constants/env.ts`

| Biến | Mặc định | Dùng cho |
|------|----------|----------|
| `GATEWAY_URL` | `http://localhost:3000` | Auth, users, presence BFF |
| `CHAT_API_URL` | `http://localhost:3002` | Chat BFF |
| `WS_URL` | `http://localhost:3000` | Socket.IO namespace `/chat` |

---

## 5. Auth — cookies, bootstrap, refresh

### Cookies — `constants/cookies.ts` + `lib/auth-cookies.ts`

| Cookie | httpOnly | TTL | Mục đích |
|--------|----------|-----|----------|
| `access_token` | yes | ~15 phút | JWT — BFF đọc gắn Bearer |
| `refresh_token` | yes | ~7 ngày | Refresh rotation |
| `auth_user` | **no** | ~7 ngày | `{ userId, email, displayName? }` — hydrate client Zustand |

| Hàm | File | Mục đích |
|-----|------|----------|
| `setAuthCookies(tokens, user)` | `auth-cookies.ts` | Ghi 3 cookie sau login/register/refresh |
| `clearAuthCookies()` | `auth-cookies.ts` | Xóa khi logout / refresh fail |
| `getAccessToken()` | `auth-cookies.ts` | Server Component / Route Handler |
| `writeAuthUserCookie(user)` | `auth-user-cookie.ts` | Client ghi lại sau bootstrap/profile |
| `userFromAccessToken(token)` | `jwt.ts` | `jose.decodeJwt` → `AuthUser` |

### Bootstrap — `providers/auth-bootstrap.tsx` → `AuthBootstrap`

1. `useAuthStore.hydrateFromCookie()` — parse `auth_user` từ `document.cookie`
2. `useProfileBootstrap()` — nếu đã auth → `GET /api/users/me` → merge profile store + cập nhật auth + cookie

### Login / Register

| Component | Hook/API | Sau thành công |
|-----------|----------|----------------|
| `LoginForm` | `login()` → `POST /api/auth/login` | `setUser`, `router.push(from \|\| "/")` |
| `RegisterForm` | `register()` → `POST /api/auth/register` | Tương tự → `/` |

### Refresh (3 điểm)

| Nơi | Cơ chế |
|-----|--------|
| `lib/api-client.ts` | Interceptor 401 → `POST /api/auth/refresh` → retry queue; fail → redirect `/login` |
| `chat/[...path]/route.ts` | `getBearerToken()` refresh server-side |
| `SocketProvider` | `connect_error` → fetch refresh → lấy ws token mới → reconnect |

### Logout — `ChatShell.handleLogout`

`logout()` → `POST /api/auth/logout` → `destroySocket()` → `useAuthStore.logout()` → `/login`

---

## 6. HTTP client & services

### `lib/api-client.ts` — Axios singleton

- `baseURL: ""` — gọi relative `/api/*`
- Response interceptor: xử lý 401 với **refresh queue** (tránh thundering herd khi nhiều request cùng lúc)

### `services/api/chat.api.ts`

| Hàm | BFF route | Dùng bởi |
|-----|-----------|----------|
| `createRoom(name)` | `POST /api/chat/rooms` | `CreateRoomDialog` |
| `joinRoom(roomId)` | `POST /api/chat/rooms/:id/members` | `useJoinRoom`, `useEnsureRoomMembership` |
| `getRoom(roomId)` | `GET /api/chat/rooms/:id` | `useRoomDetails` |
| `updateRoomName(roomId, name)` | `PATCH /api/chat/rooms/:id` | `RenameRoomDialog` mutation |
| `getMessages(roomId, cursor?)` | `GET /api/chat/rooms/:id/messages` | `useMessages` |
| `sendMessageHttp(roomId, content)` | `POST /api/chat/rooms/:id/messages` | `useSendMessage` fallback |
| `markMessageRead(messageId)` | `POST /api/chat/messages/:id/read` | `useMarkRead` fallback |
| `getRoomMembers(roomId)` | `GET /api/chat/rooms/:id/members` | `RoomMembers` query |
| `getPresence(userId)` | `GET /api/presence/:userId` | `RoomMembers` query |

### `services/api/auth.api.ts`

| Hàm | Route | Dùng bởi |
|-----|-------|----------|
| `login`, `register`, `logout` | `/api/auth/*` | Forms, ChatShell |
| `refreshSession` | `/api/auth/refresh` | *(có thể dùng trực tiếp)* |
| `getWsCredentials` | `/api/auth/ws-credentials` | `SocketProvider` |

### `services/api/profile.api.ts`

| Hàm | Route | Dùng bởi |
|-----|-------|----------|
| `getMyProfile` | `GET /api/users/me` | `useProfileBootstrap` |
| `updateMyProfile` | `PATCH /api/users/me` | `ProfileSettingsDialog` |
| `lookupUsers(ids)` | `POST /api/users/lookup` | `useUserProfiles` |

---

## 7. WebSocket

### Client — `services/socket/socket.client.ts`

| Hàm | Mục đích |
|-----|----------|
| `createSocket(token)` | `io(\`${WS_URL}/chat\`, { auth: { token }, autoConnect: false })` |
| `getSocket()` | Singleton accessor |
| `destroySocket()` | Disconnect + remove listeners — logout / auth page |

### Events — `services/socket/socket.events.ts` → `SOCKET_EVENTS`

| Constant | String | Hướng |
|----------|--------|-------|
| `PING` | `ping` | client → server |
| `ROOM_JOIN` | `room.join` | client → server |
| `MESSAGE_SEND` | `message.send` | client → server |
| `MESSAGE_READ_EMIT` | `message.read` | client → server |
| `CONNECTED` | `connected` | server → client |
| `ROOM_JOINED` | `room.joined` | server → client |
| `MESSAGE_NEW` | `message.new` | server → client |
| `MESSAGE_SENT` | `message.sent` | server → client |
| `ROOM_RENAMED` | `room.renamed` | server → client |
| `NOTIFICATION` | `notification` | server → client |

### Handlers — `services/socket/socket.handlers.ts`

| Hàm | Mục đích |
|-----|----------|
| `onSocketEvent(socket, event, handler)` | Multiplex listener (WeakMap); trả hàm unsubscribe |
| `clearSocketHandlers(socket)` | Dọn toàn bộ |

### `SocketProvider` — `providers/socket-provider.tsx`

| Logic | Chi tiết |
|-------|----------|
| Mount global | Gọi `useGlobalSocketEvents()` |
| Ngắt WS | Trang `/login`, `/register`, hoặc `!isAuthenticated` |
| Connect | `getWsCredentials()` → `createSocket` → handlers lifecycle → emit ping 30s |
| Store | Cập nhật `useSocketStore`: `status`, `connectedUserId` |
| Lỗi auth WS | Refresh session + token mới |

### `useRoomSocket(roomId)` — phạm vi phòng

| Hành vi | Gọi / side effect |
|---------|-------------------|
| Mount | `setActiveRoom(roomId)`, `clearUnread(roomId)` |
| Join socket room | Emit `ROOM_JOIN` khi connect + reconnect |
| Listen | `MESSAGE_NEW`, `MESSAGE_SENT` → `upsertMessageInCache` + `updateRoom(lastPreview)` |
| Unmount | `setActiveRoom(null)`, off listeners |

### `useGlobalSocketEvents()` — phạm vi app

| Event | Hành vi |
|-------|---------|
| `MESSAGE_NEW` | Nếu đang ở `/rooms/:id` cùng phòng → upsert cache; **ngược lại** → `incrementUnread` + `addNotification` |
| `ROOM_RENAMED` | `useRoomsStore.updateRoom` |
| `NOTIFICATION` | `useNotificationStore.addNotification` |

### Parse WS ack — `features/chat/parse-ws-response.ts`

| Hàm | Dùng bởi |
|-----|----------|
| `parseWsError(response)` | Xử lý `{ error: string }` từ gateway |
| `parseMessageFromWsAck(response)` | `useSendMessage` — lấy `Message` từ callback ack |

---

## 8. TanStack Query & cache tin nhắn

**Defaults** (`providers.tsx`): `staleTime: 30s`, `retry: 2`, `refetchOnWindowFocus: false`.

### Hooks trong `features/`

| Hook | File | Loại | Query key | Nguồn dữ liệu |
|------|------|------|-----------|---------------|
| `useMessages(roomId)` | `use-messages.ts` | `useInfiniteQuery` | `["messages", roomId]` | `getMessages` — cursor pagination |
| `useUserProfiles(ids)` | `use-user-profiles.ts` | `useQuery` | `["user-profiles", …]` | `lookupUsers` — chỉ fetch id thiếu |
| `useSendMessage(roomId)` | `use-send-message.ts` | `useMutation` | — | WS ưu tiên, HTTP fallback |
| `useProfileBootstrap()` | `use-profile-bootstrap.ts` | `useEffect` | — | `getMyProfile` |

### Hooks effect (không TanStack)

| Hook | API / WS |
|------|----------|
| `useRoomDetails(roomId)` | `getRoom` — sync vào rooms store |
| `useEnsureRoomMembership(roomId)` | `joinRoom` nếu chưa member |
| `useJoinRoom()` | `joinRoom` + `addRoom` + navigate |
| `useMarkRead()` | Debounce 500ms → WS `message.read` hoặc HTTP |

### `message-cache.ts` — thao tác cache tin nhắn

| Hàm | Khi dùng |
|-----|----------|
| `messagesQueryKey(roomId)` | Key chung cho infinite query |
| `upsertMessageInCache(data, msg)` | Tin mới từ WS (`useRoomSocket`, `useGlobalSocketEvents`) |
| `appendOptimisticMessage` | `useSendMessage.onMutate` — hiện tin pending |
| `replaceOptimisticMessage` | `onSuccess` — thay clientId bằng tin server |
| `removeOptimisticMessage` | `onError` — bỏ optimistic |

### `useSendMessage` — luồng gửi tin

1. **`mutationFn`:** socket connected → `sendViaSocket` (emit + đợi ack/`message.sent`); fail (trừ rate limit) → `sendMessageHttp`
2. **`onMutate`:** thêm message `status: "pending"` với `clientId`
3. **`onSuccess`:** replace optimistic bằng message thật
4. **`onError`:** toast theo loại lỗi (rate limit, forbidden, …)

---

## 9. Zustand stores

### `useAuthStore` — `stores/auth.store.ts`

| State | Actions | Consumers chính |
|-------|---------|-----------------|
| `user`, `isAuthenticated` | `setUser`, `hydrateFromCookie`, `logout` | Forms, ChatShell, SocketProvider, RoomView |

### `useRoomsStore` — `stores/rooms.store.ts` (persist `chat-rooms-registry`)

| State | Actions | Consumers chính |
|-------|---------|-----------------|
| `rooms[]` | `addRoom`, `updateRoom`, `clearUnread`, `incrementUnread` | RoomList, dialogs, socket hooks |
| `activeRoomId` | `setActiveRoom` | `useRoomSocket`, `useGlobalSocketEvents` logic |

Danh sách phòng **lưu localStorage** — không sync server list endpoint; user thêm phòng khi create/join.

### `useSocketStore` — `stores/socket.store.ts`

| State | Actions | Consumers |
|-------|---------|-----------|
| `status`: disconnected \| connecting \| connected \| reconnecting | `setStatus` | ConnectionBanner, SocketStatus, send/mark-read |
| `connectedUserId` | `setConnectedUserId` | SocketProvider |

### `useProfileStore` — `stores/profile.store.ts`

| State | Actions | Consumers |
|-------|---------|-----------|
| `byId: Record<id, UserProfile>` | `mergeProfiles`, `getProfile` | MessageList (tên người gửi), profile dialog |

### `useNotificationStore` — `stores/notification.store.ts`

| State | Actions | Consumers |
|-------|---------|-----------|
| `items[]` (max 50), `unreadCount` | `addNotification`, `markAllRead` | NotificationBell, global socket |

---

## 10. Components & màn hình chính

### `ChatShell` — `components/layout/chat-shell.tsx`

Layout sidebar + main: logo, notification, logout, socket status, profile, `RoomList`, `{children}`. Parse `activeRoomId` từ URL `/rooms/:id`.

### `RoomView` — `app/(chat)/rooms/[roomId]/room-view.tsx`

**Orchestrator** màn phòng — gắn mọi hook:

```
useMessages          → infinite scroll tin
useEnsureRoomMembership → đảm bảo đã join DB
useRoomDetails       → sync tên phòng vào store
useRoomSocket        → WS join room + cache realtime
```

Render: header (rename nếu owner, invite), `MessageList`, `ChatInput`, `RoomMembers`.

### Chat components

| Component | File | Hook / API chính |
|-----------|------|------------------|
| `MessageList` | `message-list.tsx` | `useMarkRead`, `useUserProfiles`; virtual scroll >100 tin |
| `ChatInput` | `chat-input.tsx` | `useSendMessage` |
| `MessageBubble` | `message-bubble.tsx` | Hiển thị pending/sent, read receipt |
| `RoomList` | `room-list.tsx` | `useRoomsStore.rooms` |
| `RoomListItem` | `room-list-item.tsx` | Link `/rooms/:id`, badge unread |
| `CreateRoomDialog` | `create-room-dialog.tsx` | `createRoom` → `addRoom` |
| `JoinRoomDialog` | `join-room-dialog.tsx` | `useJoinRoom`, parse invite |
| `RenameRoomDialog` | `rename-room-dialog.tsx` | mutation `updateRoomName` |
| `InviteRoomActions` | `invite-room-actions.tsx` | Copy URL / room ID (`lib/invite.ts`) |
| `ProfileSettingsDialog` | `profile-settings-dialog.tsx` | `updateMyProfile` |
| `RoomMembers` | `room-members.tsx` | queries members + presence |

### Auth UI

| Component | File |
|-----------|------|
| `AuthCard` | `components/auth/auth-card.tsx` — wrapper form |
| `LoginForm` | `features/auth/login-form.tsx` |
| `RegisterForm` | `features/auth/register-form.tsx` |

---

## 11. Luồng nghiệp vụ end-to-end

### 11.1 Đăng nhập

```mermaid
sequenceDiagram
  participant U as LoginForm
  participant BFF as /api/auth/login
  participant GW as Gateway
  participant Store as useAuthStore

  U->>BFF: POST { email, password }
  BFF->>GW: POST /api/auth/login
  GW-->>BFF: { accessToken, refreshToken }
  BFF->>BFF: setAuthCookies + decode user
  BFF-->>U: { user, tokens }
  U->>Store: setUser(user)
  U->>U: router.push("/")
```

Sau đó `AuthBootstrap` + `SocketProvider` chạy trên layout chat.

### 11.2 Mở phòng & load tin

```mermaid
sequenceDiagram
  participant RV as RoomView
  participant RQ as useMessages
  participant BFF as /api/chat/*
  participant CS as chat-service
  participant WS as useRoomSocket

  RV->>RQ: useInfiniteQuery
  RQ->>BFF: GET /rooms/:id/messages
  BFF->>CS: Bearer token
  CS-->>RV: pages + nextCursor

  RV->>WS: mount roomId
  WS->>WS: setActiveRoom, clearUnread
  WS->>WS: emit room.join
```

### 11.3 Gửi tin (optimistic + WS)

```mermaid
sequenceDiagram
  participant CI as ChatInput
  participant SM as useSendMessage
  participant QC as Query cache
  participant WS as Socket.IO
  participant GW as Gateway

  CI->>SM: mutate(content)
  SM->>QC: appendOptimisticMessage (pending)
  SM->>WS: emit message.send
  WS->>GW: handleMessageSend
  GW-->>WS: message.sent ack
  SM->>QC: replaceOptimisticMessage
  GW->>WS: message.new broadcast
  Note over WS,QC: useRoomSocket cũng upsert cache
```

### 11.4 Tin từ phòng khác (notification)

```mermaid
sequenceDiagram
  participant GW as Gateway
  participant GSE as useGlobalSocketEvents
  participant RS as rooms store
  participant NS as notification store

  GW->>GSE: message.new (room B)
  Note over GSE: pathname = /rooms/A
  GSE->>RS: incrementUnread(B)
  GSE->>NS: addNotification
```

### 11.5 Tham gia phòng qua link `/join/:roomId`

`JoinRoomPage` → `useJoinRoom(roomId)` → `joinRoom` API → `addRoom` store → `router.replace(/rooms/:id)`.

---

## 12. Types

### `types/auth.ts`

`RegisterDto`, `LoginDto`, `AuthTokensResponse`, `JwtPayload`, `AuthUser`

### `types/chat.ts`

`Room`, `Message` (+ optional `clientId`, `status`), `MessagesPage`, `StoredRoom`, `PresenceResponse`, `RoomMember`

### `types/profile.ts`

`UserProfile`, `UserLookupResponse`

---

## 13. Bảng tra cứu nhanh

| Câu hỏi | Bắt đầu từ |
|---------|------------|
| Token lưu ở đâu? | `lib/auth-cookies.ts`, cookie `access_token` |
| Client lấy JWT cho WS? | `GET /api/auth/ws-credentials` |
| REST chat đi đâu? | `chat.api.ts` → `/api/chat/*` → `CHAT_API_URL` |
| Ai connect socket? | `providers/socket-provider.tsx` |
| Tin realtime vào UI? | `useRoomSocket` + `useGlobalSocketEvents` → `message-cache` |
| Optimistic send? | `use-send-message.ts` |
| Danh sách phòng lưu đâu? | `useRoomsStore` persist localStorage |
| Bảo vệ route? | `src/proxy.ts` |
| Refresh 401 HTTP? | `lib/api-client.ts` interceptor |
| Hiển thị tên người gửi? | `useUserProfiles` + `resolveDisplayName` |

### Liên kết backend

Luồng server tương ứng: [`backend/docs/SOURCE_GUIDE.md`](../../backend/docs/SOURCE_GUIDE.md).

---

## Phụ lục: file ít dùng / legacy

| File | Ghi chú |
|------|---------|
| `services/storage/rooms.storage.ts` | Trùng key persist; **không được import** |
| `auth.api.getMe` | Export nhưng client dùng `/api/users/me` qua profile.api |

---

*Tài liệu bám source tại thời điểm viết. Khi thêm route/hook mới, cập nhật mục App Router và bảng tra cứu.*
