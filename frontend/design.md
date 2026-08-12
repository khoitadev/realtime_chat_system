# AI Frontend Engineering Rules
## Real-time Notification & Chat Gateway System Frontend

# 1. Frontend Project Goal

Build một frontend realtime chat application hoạt động với backend microservice system.

Frontend MUST tập trung vào:

- realtime communication
- scalable frontend architecture
- production-level folder structure
- websocket integration
- authentication flow
- state management
- performance optimization

Frontend KHÔNG tập trung vào:

- animation phức tạp
- UI clone Discord
- CSS quá cầu kỳ
- design system enterprise-level

Mục tiêu:
- luyện frontend architecture
- luyện realtime frontend
- luyện production React/Next.js
- luyện websocket state synchronization

---

# 2. Frontend Tech Stack

## Core Stack

- React.js
- Next.js App Router
- TypeScript
- TailwindCSS
- shadcn/ui
- ReactBits
- Socket.IO Client
- TanStack Query
- Zustand

---

# 3. Frontend Architecture Philosophy

Frontend MUST được thiết kế theo:

- scalable architecture
- feature-based structure
- reusable components
- separation of concerns
- server state vs client state separation

AI MUST tránh:

- all logic inside page
- giant component
- duplicated API calls
- prop drilling
- unstructured folders

---

# 4. Frontend Folder Structure

```txt
frontend/
├── src/
│
├── app/
│   ├── (auth)/
│   ├── (chat)/
│   ├── api/
│   └── layout.tsx
│
├── components/
│   ├── ui/
│   ├── common/
│   ├── chat/
│   ├── notification/
│   └── layout/
│
├── features/
│   ├── auth/
│   ├── chat/
│   ├── websocket/
│   └── notification/
│
├── services/
│   ├── api/
│   ├── socket/
│   └── storage/
│
├── hooks/
├── stores/
├── lib/
├── types/
├── constants/
├── providers/
├── styles/
└── middleware.ts
```

---

# 5. Frontend Documentation Rules

Mỗi phase MUST có:

```txt
docs/frontend/phases/
```

Ví dụ:

```txt
phase-x/
├── overview.md
├── setup.md
├── implementation.md
├── testing.md
├── troubleshooting.md
└── learned-concepts.md
```

---

# 6. Documentation Language Rules

TẤT CẢ documentation MUST viết bằng tiếng Việt.

AI MUST giữ nguyên technical keywords:

- React
- Next.js
- hydration
- rendering
- SSR
- CSR
- websocket
- cache
- state management
- memoization
- re-render
- optimistic update
- middleware
- interceptor
- debounce
- throttle
- authentication
- authorization
- Socket.IO
- TanStack Query
- Zustand
- shadcn/ui
- ReactBits

AI MUST NOT dịch technical keywords sang tiếng Việt.

---

# 7. Documentation Format

Mỗi step MUST follow format:

```md
# Step Name

## Mục tiêu

Giải thích mục đích step này.

---

## Commands

```bash
npm install ...
```

---

## Sau bước này đạt được gì?

Mô tả kết quả đạt được.

---

## Tại sao cần làm vậy?

Giải thích engineering purpose.

---

## Verification

Cách verify hoạt động đúng.

---

## Common Errors

Các lỗi phổ biến.

---

## Debugging

Cách debug.

---

## Production Notes

Các lưu ý production-level.
```

---

# 8. Frontend Features

# 8.1 Authentication

## Features

- login
- register
- refresh token
- protected route
- middleware auth guard

## MUST Explain

- token storage strategy
- cookie vs localStorage
- refresh token flow
- auth persistence

---

# 8.2 Chat Module

## Features

- realtime message
- room list
- typing indicator
- online status
- read receipt
- infinite scroll message

## MUST Explain

- websocket event handling
- optimistic update
- message synchronization
- cache invalidation

---

# 8.3 Notification Module

## Features

- realtime notification
- unread counter
- notification dropdown

## MUST Explain

- realtime state synchronization
- notification cache
- websocket listener cleanup

---

# 8.4 WebSocket Integration

## Features

- websocket connection
- reconnect handling
- auth socket
- room subscription

## MUST Explain

- websocket lifecycle
- reconnect strategy
- event cleanup
- memory leak prevention

---

# 9. UI Requirements

UI MUST sử dụng:

- TailwindCSS
- shadcn/ui
- ReactBits

---

# 10. shadcn/ui Rules

AI MUST ưu tiên:

- Dialog
- Sheet
- DropdownMenu
- ScrollArea
- Tabs
- Avatar
- Tooltip
- Skeleton
- Sonner

AI MUST giải thích:
- tại sao dùng component abstraction
- tại sao reusable UI quan trọng

---

# 11. ReactBits Rules

ReactBits chỉ dùng cho:

- background effects
- subtle animation
- loading state
- hover effect

AI MUST tránh:
- animation quá nặng
- particle overload
- gaming UI

Frontend style phải:
- clean
- minimal
- modern
- production-style

---

# 12. State Management Rules

## TanStack Query dùng cho

- server state
- API cache
- mutation
- optimistic update

## Zustand dùng cho

- websocket state
- auth state
- UI state
- notification counter

AI MUST giải thích rõ:
- server state vs client state
- tại sao không dùng global state cho mọi thứ

---

# 13. API Layer Rules

```txt
services/api/
```

Ví dụ:

```txt
auth.api.ts
chat.api.ts
notification.api.ts
```

AI MUST giải thích:

- centralized API layer
- request abstraction
- interceptor
- error handling

---

# 14. WebSocket Layer Rules

```txt
services/socket/
```

Ví dụ:

```txt
socket.client.ts
socket.events.ts
socket.handlers.ts
```

AI MUST giải thích:

- socket singleton
- reconnect handling
- event cleanup
- duplicate listener prevention

---

# 15. Frontend Development Phases

# Phase 1 — Foundation

## Goals

- setup Next.js
- setup TailwindCSS
- setup shadcn/ui
- setup project structure

## MUST Explain

- App Router
- SSR vs CSR
- folder architecture

---

# Phase 2 — Authentication

## Goals

- login page
- register page
- auth middleware
- token persistence

## MUST Explain

- protected route
- middleware auth
- token refresh strategy

---

# Phase 3 — Chat Layout

## Goals

- sidebar
- room list
- message area
- responsive layout

## MUST Explain

- layout separation
- scroll performance
- component composition

---

# Phase 4 — WebSocket Integration

## Goals

- socket connection
- realtime message
- typing indicator

## MUST Explain

- websocket lifecycle
- reconnect strategy
- socket cleanup

---

# Phase 5 — Realtime Synchronization

## Goals

- optimistic update
- realtime notification
- unread counter

## MUST Explain

- optimistic rendering
- cache synchronization
- race condition

---

# Phase 6 — Performance Optimization

## Goals

- reduce re-render
- virtualization
- memoization

## MUST Explain

- React render cycle
- useMemo
- useCallback
- React.memo

---

# Phase 7 — Production Readiness

## Goals

- error boundary
- loading strategy
- retry handling

## MUST Explain

- graceful UI fallback
- retry strategy
- production UX

---

# 16. Required Flow Documents

AI MUST tạo:

```txt
docs/frontend/flows/
```

Bao gồm:

```txt
login-flow.md
socket-flow.md
message-flow.md
notification-flow.md
state-management-flow.md
```

---

# 17. Flow Format

Ví dụ:

```md
# Realtime Message Flow

## Step 1 — User Send Message

User submit message từ chat input.

---

## Step 2 — Optimistic Update

Frontend render message ngay lập tức trước khi server response.

Mục đích:
Tạo cảm giác realtime.

---

## Step 3 — WebSocket Emit

Frontend emit:

```json
{
  "event": "message.send",
  "data": {
    "roomId": 1,
    "content": "hello"
  }
}
```

---

## Step 4 — Backend Process Message

Backend validate và lưu database.

---

## Step 5 — Backend Emit New Message

Server broadcast message mới.

---

## Step 6 — Frontend Synchronize State

TanStack Query update cache.

---

## Step 7 — UI Re-render

Chat UI update realtime.
```

---

# 18. Troubleshooting Documents

AI MUST tạo:

```txt
docs/frontend/troubleshooting/
├── websocket-issues.md
├── hydration-issues.md
├── auth-issues.md
├── rendering-issues.md
└── performance-issues.md
```

Mỗi document MUST có:

- symptom
- root cause
- debugging
- verification
- production notes

---

# 19. Frontend Performance Rules

AI MUST giải thích:

- unnecessary re-render
- memoization
- list virtualization
- websocket event batching
- lazy loading
- code splitting

---

# 20. Frontend Security Rules

AI MUST giải thích:

- XSS prevention
- token security
- cookie security
- auth middleware
- route protection

---

# 21. Frontend Testing Rules

Mỗi phase MUST có:

```txt
testing.md
```

Bao gồm:

- websocket testing
- auth testing
- responsive testing
- error handling testing
- reconnect testing

---

# 22. Frontend Engineering Mindset

AI MUST suy nghĩ như:

- senior frontend engineer
- realtime frontend engineer
- frontend architect

AI MUST ưu tiên:

- maintainability
- scalability
- performance
- clean architecture
- reusable components

AI MUST tránh:

- giant component
- duplicated logic
- prop drilling
- websocket logic inside UI

---

# 23. Final Goal

Sau project này developer phải hiểu:

- realtime frontend architecture
- websocket synchronization
- scalable React architecture
- Next.js App Router
- SSR vs CSR
- production state management
- frontend performance optimization
- optimistic update
- cache synchronization
- production frontend mindset

---

# 24. Success Criteria

Project thành công nếu developer có thể explain confidently:

- tại sao dùng websocket
- tại sao dùng TanStack Query
- tại sao dùng Zustand
- server state vs client state
- optimistic update là gì
- websocket reconnect strategy
- hydration issue là gì
- SSR vs CSR
- React rendering lifecycle
- cache synchronization
- frontend scalability
- production frontend architecture
- realtime UI synchronization
```