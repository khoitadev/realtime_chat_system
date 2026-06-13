"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { joinRoom } from "@/services/api/chat.api";
import { useRoomsStore } from "@/stores/rooms.store";
import { isValidRoomId } from "@/lib/invite";

export function useJoinRoom() {
  const router = useRouter();
  const addRoom = useRoomsStore((s) => s.addRoom);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const joinById = useCallback(
    async (rawRoomId: string, displayName?: string) => {
      const roomId = rawRoomId.trim();
      if (!isValidRoomId(roomId)) {
        setError("Room ID hoặc link mời không hợp lệ.");
        return false;
      }

      setLoading(true);
      setError("");
      try {
        await joinRoom(roomId);
        addRoom({
          id: roomId,
          name: displayName?.trim() || `Room ${roomId.slice(0, 8)}`,
          joinedAt: new Date().toISOString(),
          unreadCount: 0,
        });
        router.push(`/rooms/${roomId}`);
        return true;
      } catch {
        setError("Không thể tham gia phòng. Kiểm tra link hoặc Room ID.");
        return false;
      } finally {
        setLoading(false);
      }
    },
    [addRoom, router],
  );

  return { joinById, loading, error, setError };
}
