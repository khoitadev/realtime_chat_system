"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { getSocket } from "@/services/socket/socket.client";
import { onSocketEvent } from "@/services/socket/socket.handlers";
import { SOCKET_EVENTS } from "@/services/socket/socket.events";
import { messagesQueryKey, upsertMessageInCache } from "@/features/chat/message-cache";
import { useRoomsStore } from "@/stores/rooms.store";
import { useNotificationStore } from "@/stores/notification.store";
import { useSocketStore } from "@/stores/socket.store";
import type { InfiniteData } from "@tanstack/react-query";
import type { Message, MessagesPage } from "@/types/chat";

export function useGlobalSocketEvents() {
  const pathname = usePathname();
  const queryClient = useQueryClient();
  const socketStatus = useSocketStore((s) => s.status);
  const incrementUnread = useRoomsStore((s) => s.incrementUnread);
  const updateRoom = useRoomsStore((s) => s.updateRoom);
  const addNotification = useNotificationStore((s) => s.addNotification);

  useEffect(() => {
    const socket = getSocket();
    if (!socket) return;

    const activeMatch = /^\/rooms\/([^/]+)/.exec(pathname);
    const activeRoomId = activeMatch?.[1] ?? null;

    const handleMessageNew = (msg: Message) => {
      if (!msg?.roomId || !msg?.id) return;

      if (activeRoomId && msg.roomId === activeRoomId) {
        queryClient.setQueryData<InfiniteData<MessagesPage>>(
          messagesQueryKey(activeRoomId),
          (old) => upsertMessageInCache(old, msg),
        );
        return;
      }

      incrementUnread(msg.roomId, msg.content);
      addNotification({
        id: `${msg.id}-${Date.now()}`,
        title: "Tin nhắn mới",
        body: msg.content,
        roomId: msg.roomId,
        createdAt: msg.createdAt ?? new Date().toISOString(),
      });
    };

    const unsub = onSocketEvent(socket, SOCKET_EVENTS.MESSAGE_NEW, handleMessageNew);

    const handleRoomRenamed = (payload: {
      roomId?: string;
      name?: string;
      ownerId?: string;
    }) => {
      if (!payload?.roomId || !payload?.name) return;
      updateRoom(payload.roomId, {
        name: payload.name,
        ...(payload.ownerId ? { ownerId: payload.ownerId } : {}),
      });
    };

    const unsubRoomRenamed = onSocketEvent(
      socket,
      SOCKET_EVENTS.ROOM_RENAMED,
      handleRoomRenamed,
    );

    const unsubNotification = onSocketEvent(
      socket,
      SOCKET_EVENTS.NOTIFICATION,
      (payload: { title?: string; body?: string; roomId?: string }) => {
        addNotification({
          id: crypto.randomUUID(),
          title: payload.title ?? "Thông báo",
          body: payload.body ?? "",
          roomId: payload.roomId,
          createdAt: new Date().toISOString(),
        });
      },
    );

    return () => {
      unsub();
      unsubRoomRenamed();
      unsubNotification();
    };
  }, [pathname, socketStatus, queryClient, incrementUnread, updateRoom, addNotification]);
}
