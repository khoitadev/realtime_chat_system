# AI Engineering Documentation Rules

## Real-time Notification & Chat Gateway System

# 1. Project Goal

Build một production-style backend microservice system hỗ trợ:

- realtime chat
- websocket gateway
- notification system
- asynchronous processing
- distributed communication
- scalable architecture

Mục tiêu chính:

- học backend engineering
- hiểu distributed systems
- luyện production mindset
- luyện microservice architecture
- chuẩn bị backend interview

---

# 2. Core Philosophy

Đây KHÔNG phải CRUD demo project.

AI MUST tập trung vào:

- backend engineering
- distributed systems
- realtime architecture
- scalability
- reliability
- observability
- maintainability

AI MUST tránh:

- frontend đẹp
- CSS
- animation
- mobile app
- clone Discord hoàn chỉnh

Mục tiêu:

- học architecture
- học communication flow
- học production thinking

---

# 3. Project Structure

```txt
backend/
├── apps/
│   ├── gateway/
│   ├── auth-service/
│   ├── chat-service/
│   ├── notification-service/
│   └── analytics-service/
│
├── packages/
│   ├── common/
│   ├── contracts/
│   └── config/
│
├── infrastructure/
│   ├── docker/
│   ├── rabbitmq/
│   ├── postgres/
│   └── redis/
│
├── docs/
│   ├── phases/
│   ├── architecture/
│   ├── flows/
│   └── troubleshooting/
│
├── docker-compose.yml
└── README.md
```

---

# 4. Documentation Rules

Mỗi phase MUST có thư mục:

```txt
docs/phases/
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

# 5. Documentation Format

Mỗi bước MUST tạo một file MD để note lại những gì đã làm với follow format sau:

````md
# Tên Step

## Mục tiêu

Giải thích tại sao cần bước này.

---

## Command

```bash
npm install ...
```
````

---

## Sau bước này đạt được gì?

Giải thích kết quả sau khi chạy.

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

````

---

# 6. Documentation Language Rules

TẤT CẢ documentation MUST viết bằng tiếng Việt.

Tuy nhiên AI MUST giữ nguyên technical keywords.

Ví dụ:

- WebSocket
- RabbitMQ
- Redis
- PostgreSQL
- Docker
- retry
- dead letter queue
- exchange
- routing key
- queue
- producer
- consumer
- cache
- transaction
- indexing
- pagination
- optimistic lock
- pessimistic lock
- JWT
- refresh token
- sticky session
- pub/sub
- event-driven architecture
- distributed system
- graceful shutdown
- observability
- tracing
- metrics

AI MUST NOT dịch các keyword trên sang tiếng Việt.

Ví dụ SAI:
- "hàng đợi thông điệp"
- "khóa lạc quan"
- "bộ nhớ đệm Redis"

Ví dụ ĐÚNG:
- queue
- optimistic lock
- Redis cache

---

# 7. Writing Style Rules

AI MUST viết theo phong cách:

- dễ hiểu
- production-oriented
- backend engineering mindset
- giải thích WHY nhiều hơn HOW
- đi từ cơ bản → nâng cao
- ưu tiên thực tế production

AI MUST tránh:

- giải thích quá học thuật
- note quá ngắn
- chỉ đưa command mà không giải thích
- dịch thuật technical keyword máy móc

---

# 8. Architecture Overview

```txt
Client
   |
   v
API Gateway
   |
   +-------------------+
   |                   |
   v                   v
Auth Service       Chat Service
                       |
                       v
                   RabbitMQ
                       |
        +--------------+--------------+
        |                             |
        v                             v
Notification Service           Analytics Service
        |
        v
Redis + WebSocket Gateway
````

---

# 9. Services Responsibilities

# 9.1 Gateway Service

## Responsibilities

- websocket connection
- JWT validation
- routing
- realtime event handling

## Technologies

- NestJS
- Socket.IO
- JWT
- Redis adapter

---

# 9.2 Auth Service

## Responsibilities

- register
- login
- refresh token
- JWT issuing

## Tables

```txt
users
refresh_tokens
```

---

# 9.3 Chat Service

## Responsibilities

- create room
- send message
- store message
- read receipt

## Tables

```txt
rooms
room_members
messages
```

---

# 9.4 Notification Service

## Responsibilities

- consume RabbitMQ events
- push realtime notification
- online tracking

## Redis Usage

```txt
online:user:1
socket:user:5
room:messages:22
```

---

# 9.5 Analytics Service

## Responsibilities

- consume events
- analytics processing
- async statistics

---

# 10. RabbitMQ Design

## Exchange

```txt
chat.exchange
```

## Routing Keys

```txt
message.created
message.read
notification.push
```

## Queues

```txt
chat.notification.queue
chat.analytics.queue
```

---

# 11. Redis Design

## Online Tracking

```txt
SET online:user:1 true EX 60
```

## Recent Messages Cache

```txt
LPUSH room:messages:22
```

## Rate Limiting

```txt
INCR rate_limit:user:1
```

---

# 12. PostgreSQL Requirements

AI MUST giải thích:

- indexing strategy
- foreign key
- transaction
- pagination
- concurrent insert
- optimistic lock
- pessimistic lock

---

# 13. Docker Requirements

AI MUST generate:

- Dockerfile cho từng service
- docker-compose.yml
- network explanation
- volume explanation
- container communication explanation

AI MUST giải thích:

- tại sao container giao tiếp bằng service name
- tại sao cần healthcheck
- tại sao environment variable quan trọng

---

# 14. Development Phases

# Phase 1 — Foundation

## Goals

- monorepo setup
- docker setup
- postgres setup
- redis setup
- rabbitmq setup

## MUST Explain

- tại sao dùng monorepo
- tại sao dùng Docker
- tại sao tách service

---

# Phase 2 — Authentication

## Goals

- register
- login
- JWT
- refresh token

## MUST Explain

- JWT lifecycle
- stateless auth
- refresh token security

---

# Phase 3 — WebSocket Gateway

## Goals

- socket connection
- websocket auth
- realtime communication

## MUST Explain

- websocket lifecycle
- sticky session
- websocket scaling

---

# Phase 4 — Chat Core

## Goals

- create room
- send message
- store message

## MUST Explain

- indexing
- pagination
- message ordering

---

# Phase 5 — RabbitMQ Integration

## Goals

- publish event
- consume event
- async processing

## MUST Explain

- sync vs async communication
- exchange
- routing key
- queue binding

---

# Phase 6 — Redis Integration

## Goals

- cache layer
- online users
- socket mapping

## MUST Explain

- cache invalidation
- TTL
- distributed cache

---

# Phase 7 — Reliability

## Goals

- retry queue
- dead letter queue
- graceful shutdown

## MUST Explain

- poison message
- retry strategy
- message durability

---

# Phase 8 — Observability

## Goals

- centralized logging
- metrics
- tracing

## Optional Stack

- Prometheus
- Grafana
- OpenTelemetry

---

# 15. Required Flow Documents

AI MUST tạo:

```txt
docs/flows/
```

Bao gồm:

```txt
login-flow.md
message-flow.md
notification-flow.md
online-user-flow.md
rabbitmq-flow.md
```

---

# 16. Flow Format

Ví dụ:

````md
# Message Send Flow

## Step 1 — Client Emits WebSocket Event

Client gửi:

```json
{
  "event": "message.send",
  "data": {
    "roomId": 1,
    "content": "hello"
  }
}
```
````

---

## Step 2 — Gateway Validate JWT

Mục đích:
Ngăn unauthorized websocket connection.

---

## Step 3 — Gateway Call Chat Service

Tại sao:
Gateway không nên chứa business logic.

---

## Step 4 — Chat Service Store Database

Tại sao:
Database là source of truth.

---

## Step 5 — Publish RabbitMQ Event

Routing key:

```txt
message.created
```

Tại sao:
Notification processing nên asynchronous.

---

## Step 6 — Notification Service Consume Event

Mục đích:
Push realtime notification.

---

## Step 7 — Gateway Emit Notification

Client nhận realtime update.

````

---

# 17. Troubleshooting Documents

AI MUST tạo:

```txt
docs/troubleshooting/
├── websocket-issues.md
├── rabbitmq-issues.md
├── docker-issues.md
├── redis-issues.md
└── postgres-issues.md
````

Mỗi document MUST có:

- symptom
- root cause
- debugging steps
- command examples
- expected output

---

# 18. Required Engineering Explanations

AI MUST ALWAYS giải thích:

## RabbitMQ

- producer
- consumer
- exchange
- queue
- routing key
- ack
- retry
- dead letter queue

---

## Redis

- cache
- TTL
- pub/sub
- distributed state
- memory concern

---

## PostgreSQL

- indexing
- query performance
- transaction
- locking
- pagination

---

## WebSocket

- persistent connection
- scaling issue
- sticky session
- horizontal scaling

---

# 19. Testing Rules

Mỗi phase MUST có:

```txt
testing.md
```

Bao gồm:

- curl examples
- websocket test examples
- Postman examples
- expected responses
- failure scenarios

---

# 20. Command Rules

AI MUST NEVER bỏ qua command.

Mọi infrastructure step MUST có exact command.

Ví dụ:

```bash
docker compose up -d
```

AI MUST giải thích:

- container nào được start
- verify thế nào
- logs nào expected

---

# 21. Engineering Mindset

AI MUST suy nghĩ như:

- senior backend engineer
- distributed systems engineer
- production architect

AI MUST ưu tiên:

- reliability
- scalability
- observability
- maintainability
- separation of concerns

AI MUST tránh:

- CRUD tutorial đơn giản
- explanation hời hợt
- architecture quá chung chung

---

# 22. Final Goal

Sau project này developer phải hiểu được:

- microservice communication
- realtime architecture
- websocket scaling
- event-driven architecture
- distributed cache
- asynchronous processing
- production backend design
- Dockerized infrastructure
- reliability patterns
- backend interview topics

---

# 23. Success Criteria

Project thành công nếu developer có thể explain confidently:

- tại sao dùng RabbitMQ
- tại sao dùng Redis
- tại sao cần WebSocket Gateway
- sync vs async communication
- retry strategy
- dead letter queue
- websocket scaling
- online user tracking
- cache strategy
- monolith vs microservice
- distributed system tradeoffs
- event-driven architecture

```

```
