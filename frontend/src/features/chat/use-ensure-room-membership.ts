"use client";

import { useEffect } from "react";
import { joinRoom } from "@/services/api/chat.api";
import { useRoomsStore } from "@/stores/rooms.store";

/** Đảm bảo user là member phòng trên DB trước khi gửi/đọc tin. */
export function useEnsureRoomMembership(roomId: string) {
  const addRoom = useRoomsStore((s) => s.addRoom);

  useEffect(() => {
    if (!roomId) return;

    let cancelled = false;

    const ensureMembership = async () => {
      try {
        await joinRoom(roomId);
        if (cancelled) return;

        const rooms = useRoomsStore.getState().rooms;
        if (!rooms.some((r) => r.id === roomId)) {
          addRoom({
            id: roomId,
            name: `Room ${roomId.slice(0, 8)}`,
            joinedAt: new Date().toISOString(),
            unreadCount: 0,
          });
        }
      } catch {
        /* room.join WS sẽ thử join lại; lỗi hiển thị khi gửi tin */
      }
    };

    ensureMembership();

    return () => {
      cancelled = true;
    };
  }, [roomId, addRoom]);
}
