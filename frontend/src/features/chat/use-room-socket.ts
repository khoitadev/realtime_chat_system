"use client";

import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { getSocket } from "@/services/socket/socket.client";
import { onSocketEvent } from "@/services/socket/socket.handlers";
import { SOCKET_EVENTS } from "@/services/socket/socket.events";
import { useRoomsStore } from "@/stores/rooms.store";
import { useSocketStore } from "@/stores/socket.store";
import type { Message } from "@/types/chat";
import { messagesQueryKey, upsertMessageInCache } from "./message-cache";
import type { InfiniteData } from "@tanstack/react-query";
import type { MessagesPage } from "@/types/chat";

export function useRoomSocket(roomId: string) {
  const queryClient = useQueryClient();
  const socketStatus = useSocketStore((s) => s.status);
  const setActiveRoom = useRoomsStore((s) => s.setActiveRoom);
  const clearUnread = useRoomsStore((s) => s.clearUnread);
  const updateRoom = useRoomsStore((s) => s.updateRoom);

  useEffect(() => {
    setActiveRoom(roomId);
    clearUnread(roomId);

    const socket = getSocket();
    if (!socket) return;

    const appendMessage = (msg: Message) => {
      if (msg.roomId !== roomId) return;
      queryClient.setQueryData<InfiniteData<MessagesPage>>(
        messagesQueryKey(roomId),
        (old) => upsertMessageInCache(old, msg),
      );
      updateRoom(roomId, { lastPreview: msg.content });
    };

    const joinRoom = () => {
      if (!socket.connected) return;
      socket.emit(SOCKET_EVENTS.ROOM_JOIN, { roomId });
    };

    joinRoom();
    socket.on("connect", joinRoom);

    const unsubNew = onSocketEvent(socket, SOCKET_EVENTS.MESSAGE_NEW, appendMessage);
    const unsubSent = onSocketEvent(socket, SOCKET_EVENTS.MESSAGE_SENT, appendMessage);

    return () => {
      socket.off("connect", joinRoom);
      unsubNew();
      unsubSent();
      setActiveRoom(null);
    };
  }, [roomId, socketStatus, queryClient, setActiveRoom, clearUnread, updateRoom]);
}
