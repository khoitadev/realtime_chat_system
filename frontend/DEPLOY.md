# Deploy Frontend — hướng dẫn từ A → Z

Checklist deploy Next.js lên **Vercel** (BFF + cookie httpOnly), nối API `https://api.khoita.io.vn`.  
Làm **sau khi backend đã healthy** — xem [`backend/DEPLOY.md`](../backend/DEPLOY.md).

```
Browser
  → https://app.khoita.io.vn          (Next trên Vercel)
       ├─ /api/auth/*  /api/chat/*    (Route Handlers / BFF)
       │       ↓ server-side
       │  https://api.khoita.io.vn    (GATEWAY_URL / CHAT_API_URL)
       └─ WebSocket                   (NEXT_PUBLIC_WS_URL → api…)
```

**Quan trọng:** DevTools Network sẽ thấy request tới **`app…/api/...`**, không phải `api…` trực tiếp. Đó là đúng thiết kế BFF. Gọi sang API là việc của server Vercel.

---

## 0. Điều kiện tiên quyết

- [ ] Backend: `curl -sI https://api.khoita.io.vn/health` → **200**
- [ ] Caddy đã route `/rooms*` + `/messages*` → chat-service (không 404)
- [ ] Đăng ký/login thử qua `curl` hoặc Postman tới `https://api.khoita.io.vn/api/auth/register` không còn 500 TLS
- [ ] Repo GitHub có thư mục `frontend/`
- [ ] Account Vercel (login bằng GitHub)

---

## 1. Env cần có (Production)

| Name | Value (production) |
|------|---------------------|
| `NEXT_PUBLIC_GATEWAY_URL` | `https://api.khoita.io.vn` |
| `NEXT_PUBLIC_CHAT_API_URL` | `https://api.khoita.io.vn` |
| `NEXT_PUBLIC_WS_URL` | `https://api.khoita.io.vn` |
| `GATEWAY_URL` | `https://api.khoita.io.vn` |
| `CHAT_API_URL` | `https://api.khoita.io.vn` |

- `NEXT_PUBLIC_*` bake vào client bundle — **đổi phải Redeploy**
- `GATEWAY_URL` / `CHAT_API_URL` chỉ dùng trên server (Route Handlers)
- Không có slash cuối (`…vn/` dễ lỗi)

Local (tham khảo): [`frontend/.env.example`](./.env.example).

---

## 2. Deploy trên Vercel (lần đầu)

1. [vercel.com/new](https://vercel.com/new) → Import repo GitHub  
2. **Root Directory** → Edit → chọn **`frontend`** (bắt buộc)  
3. Framework: **Next.js** (mặc định)  
4. Install / Build: để Vercel detect `pnpm` nếu có lockfile  
5. **Environment Variables** → thêm đủ **5** biến ở trên (scope **Production**; nên tick cả Preview nếu test branch)  
6. Deploy  

URL mặc định: `https://<project>.vercel.app`.

### Custom domain (vd. `app.khoita.io.vn`)

1. Vercel → Project → **Settings → Domains** → thêm `app.khoita.io.vn`  
2. Cloudflare DNS: CNAME/A theo hướng dẫn Vercel  
3. Có thể **Proxied (cam)** cho FE; API vẫn **grey** như backend guide  

---

## 3. Kiểm tra sau deploy

### 3.1 Trang load

- Mở `https://app.khoita.io.vn` (hoặc `*.vercel.app`)  
- Trang login/register hiện bình thường  

### 3.2 Auth

1. **Register** user mới  
2. **Login**  
3. DevTools → Network → `POST /api/auth/login` trên host **`app…`**  
   - 200 = OK  
   - 500: xem Response + Vercel **Logs**; thường do API backend lỗi (không phải “quên gọi api”)  

Nếu UI hiện “401 — invalid credentials” nhưng Network là **500**: form đang map lỗi chung — tin Network/Vercel log.

### 3.3 Chat realtime

- [ ] Tạo room, mở 2 tab / 2 user  
- [ ] Gửi tin thấy realtime  
- [ ] Refresh vẫn còn session (cookie)  

### 3.4 Xác nhận BFF gọi API

Vercel → Deployment → log function `/api/auth/login` → mục **External APIs** phải có  
`POST api.khoita.io.vn/api/auth/login`.

---

## 4. Redeploy / CI

- Vercel **tự deploy** khi push `main` (nếu Git integration bật) — độc lập với GitHub Actions backend  
- Đổi env `NEXT_PUBLIC_*` → **Settings → Environment Variables** → Save → **Deployments → Redeploy**  
- Root Directory luôn là `frontend` — đừng để root monorepo  

---

## 5. Không làm

- Static export / chỉ CDN: mất Route Handlers `/api/*` và cookie httpOnly  
- Trỏ `CHAT_API_URL` tới `localhost:3002` trên Vercel  
- Expect browser gọi thẳng `api.khoita.io.vn/api/auth/login` (trừ khi cố ý bỏ BFF)  
- Đặt Nest frontend Docker trên VPS nếu đã chọn Vercel (lãng phí RAM)

---

## 6. Troubleshooting

| Triệu chứng | Cách xử lý |
|-------------|------------|
| Build fail trên Vercel | Xem log; Root Directory = `frontend`; Node 20+ |
| Login 500, External API có gọi `api…` | Lỗi **backend** — `docker logs` auth-service (TLS CA, Prisma, …) |
| Login 500, External APIs “No outgoing” / fallback localhost | Thiếu env trên deployment đang chạy → set env + **Redeploy** |
| Env chỉ Production, test Preview | Thêm env cho Preview hoặc merge vào `main` |
| CORS / cookie | Cookie set trên domain `app…` (same-site BFF); `Secure` khi production |
| WS không nối | `NEXT_PUBLIC_WS_URL=https://api.khoita.io.vn`; API DNS grey; Caddy/gateway Up |
| Chat 404 | Caddy chưa route `/rooms*` → chat-service — xem backend DEPLOY |

---

## 7. Checklist “đã xong”

- [ ] Site `app…` hoặc `*.vercel.app` mở được  
- [ ] Register + login OK  
- [ ] Chat 2 tab realtime OK  
- [ ] Vercel External API trỏ `https://api.khoita.io.vn`  
- [ ] 5 env Production đúng, không slash cuối  

Optional local Docker FE (hiếm khi cần production): `cd frontend && docker compose up -d --build` — xem [`frontend/docker-compose.yml`](./docker-compose.yml).
