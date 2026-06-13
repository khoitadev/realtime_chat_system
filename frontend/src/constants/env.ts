export const GATEWAY_URL =
  process.env.GATEWAY_URL ?? process.env.NEXT_PUBLIC_GATEWAY_URL ?? "http://localhost:3000";

export const CHAT_API_URL =
  process.env.CHAT_API_URL ?? process.env.NEXT_PUBLIC_CHAT_API_URL ?? "http://localhost:3002";

export const WS_URL =
  process.env.NEXT_PUBLIC_WS_URL ?? process.env.NEXT_PUBLIC_GATEWAY_URL ?? "http://localhost:3000";
