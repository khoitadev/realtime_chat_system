"use client";

import { useEffect, useRef } from "react";
import { listJoinedRooms } from "@/services/api/chat.api";
import { useAuthStore } from "@/stores/auth.store";
import { useRoomsStore } from "@/stores/rooms.store";
import type { StoredRoom } from "@/types/chat";

export function useSyncJoinedRooms() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const userId = useAuthStore((s) => s.user?.userId);
  const syncFromServer = useRoomsStore((s) => s.syncFromServer);
  const clearRooms = useRoomsStore((s) => s.clearRooms);
  const lastSyncedUserId = useRef<string | null>(null);

  useEffect(() => {
    if (!isAuthenticated || !userId) {
      if (lastSyncedUserId.current !== null) {
        clearRooms();
        lastSyncedUserId.current = null;
      }
      return;
    }

    let cancelled = false;

    const sync = async () => {
      try {
        const joined = await listJoinedRooms();
        if (cancelled) return;
        const rooms: StoredRoom[] = joined.map((room) => ({
          id: room.id,
          name: room.name,
          ownerId: room.ownerId,
          joinedAt: room.joinedAt,
        }));
        syncFromServer(rooms);
        lastSyncedUserId.current = userId;
      } catch {
        // Keep local cache if API fails (e.g. chat-service down).
      }
    };

    void sync();

    return () => {
      cancelled = true;
    };
  }, [isAuthenticated, userId, syncFromServer, clearRooms]);
}
