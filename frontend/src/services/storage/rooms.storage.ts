import type { StoredRoom } from "@/types/chat";

const KEY = "chat-rooms-registry";

export function loadRoomsFromStorage(): StoredRoom[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as { state?: { rooms?: StoredRoom[] } };
    return parsed.state?.rooms ?? [];
  } catch {
    return [];
  }
}
