"use client";

import { useEffect } from "react";
import { getRoom } from "@/services/api/chat.api";
import { useRoomsStore } from "@/stores/rooms.store";

/** Đồng bộ tên phòng từ server khi mở phòng. */
export function useRoomDetails(roomId: string) {
  const updateRoom = useRoomsStore((s) => s.updateRoom);
  const addRoom = useRoomsStore((s) => s.addRoom);

  useEffect(() => {
    if (!roomId) return;

    let cancelled = false;

    const syncRoomDetails = async () => {
      try {
        const room = await getRoom(roomId);
        if (cancelled) return;

        const state = useRoomsStore.getState();
        if (state.rooms.some((r) => r.id === roomId)) {
          updateRoom(roomId, { name: room.name, ownerId: room.ownerId });
        } else {
          addRoom({
            id: room.id,
            name: room.name,
            ownerId: room.ownerId,
            joinedAt: new Date().toISOString(),
            unreadCount: 0,
          });
        }
      } catch {
        /* membership hook sẽ join; tên giữ từ local registry */
      }
    };

    syncRoomDetails();

    return () => {
      cancelled = true;
    };
  }, [roomId, updateRoom, addRoom]);
}
