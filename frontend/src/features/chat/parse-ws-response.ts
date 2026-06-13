import type { Message } from "@/types/chat";

export type WsAckResponse<T> = {
  event?: string;
  data?: T;
  error?: string;
};

export function parseWsError(response: unknown): string | null {
  if (!response || typeof response !== "object") return null;
  const err = (response as WsAckResponse<unknown>).error;
  return typeof err === "string" && err.length > 0 ? err : null;
}

export function parseMessageFromWsAck(response: unknown): Message | null {
  const error = parseWsError(response);
  if (error) throw new Error(error);

  if (!response || typeof response !== "object") return null;

  const wrapped = response as WsAckResponse<Message>;
  if (wrapped.data && typeof wrapped.data === "object" && "id" in wrapped.data) {
    return wrapped.data;
  }

  if ("id" in response && "roomId" in response && "content" in response) {
    return response as Message;
  }

  return null;
}
