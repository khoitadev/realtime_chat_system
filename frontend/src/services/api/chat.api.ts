import { apiClient } from "@/lib/api-client";
import type {
  JoinedRoom,
  Message,
  MessageSearchPage,
  MessagesPage,
  Room,
  RoomMember,
} from "@/types/chat";

export async function listJoinedRooms() {
  const res = await apiClient.get<JoinedRoom[]>("/api/chat/rooms");
  return res.data;
}

export async function getRoom(roomId: string) {
  const res = await apiClient.get<Room>(`/api/chat/rooms/${roomId}`);
  return res.data;
}

export async function updateRoomName(roomId: string, name: string) {
  const res = await apiClient.patch<Room>(`/api/chat/rooms/${roomId}`, { name });
  return res.data;
}

export async function createRoom(name: string) {
  const res = await apiClient.post<Room>("/api/chat/rooms", { name });
  return res.data;
}

export async function joinRoom(roomId: string) {
  const res = await apiClient.post(`/api/chat/rooms/${roomId}/members`, {});
  return res.data;
}

export async function getMessages(roomId: string, cursor?: string, limit = 20) {
  const res = await apiClient.get<MessagesPage>(`/api/chat/rooms/${roomId}/messages`, {
    params: { cursor, limit },
  });
  return res.data;
}

export async function searchRoomMessages(roomId: string, q: string, limit = 20) {
  const res = await apiClient.get<MessageSearchPage>(
    `/api/chat/rooms/${roomId}/messages/search`,
    { params: { q, limit } },
  );
  return res.data;
}

/** Full-text search across all rooms the user has joined. */
export async function searchJoinedMessages(q: string, limit = 20) {
  const res = await apiClient.get<MessageSearchPage>("/api/chat/messages/search", {
    params: { q, limit },
  });
  return res.data;
}

export async function sendMessageHttp(roomId: string, content: string) {
  const res = await apiClient.post<Message>(`/api/chat/rooms/${roomId}/messages`, { content });
  return res.data;
}

export async function markMessageRead(messageId: string) {
  const res = await apiClient.post(`/api/chat/messages/${messageId}/read`, {});
  return res.data;
}

export async function getRoomMembers(roomId: string) {
  const res = await apiClient.get<RoomMember[]>(`/api/chat/rooms/${roomId}/members`);
  return res.data;
}

export async function getPresence(userId: string) {
  const res = await apiClient.get<{ userId: string; online: boolean }>(
    `/api/presence/${userId}`,
  );
  return res.data;
}
