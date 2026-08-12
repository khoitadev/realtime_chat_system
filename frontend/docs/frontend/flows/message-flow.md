# Realtime Message Flow

## Step 1 — User Send Message

User submit từ `ChatInput`.

---

## Step 2 — Optimistic Update

`useSendMessage` thêm message `pending` vào TanStack Query cache.

---

## Step 3 — WebSocket Emit

```json
{
  "event": "message.send",
  "data": { "roomId": "...", "content": "hello" }
}
```

---

## Step 4 — Backend Process

Gateway validate JWT, rate limit, gọi chat-service lưu DB.

---

## Step 5 — Ack + Broadcast

- `message.sent` → sender ack
- `message.new` → broadcast room (+ RabbitMQ path cho HTTP send)

---

## Step 6 — Frontend Synchronize

`useRoomSocket` / `upsertMessageInCache` dedupe theo `message.id`.

---

## Step 7 — UI Re-render

`MessageList` hiển thị tin mới; replace optimistic khi có id server.
