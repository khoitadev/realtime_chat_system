"use client";

import { useCallback, useRef } from "react";
import { getSocket } from "@/services/socket/socket.client";
import { SOCKET_EVENTS } from "@/services/socket/socket.events";
import { markMessageRead } from "@/services/api/chat.api";
import { useSocketStore } from "@/stores/socket.store";

export function useMarkRead() {
  const socketStatus = useSocketStore((s) => s.status);
  const pending = useRef(new Set<string>());
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const markRead = useCallback(
    (messageId: string) => {
      if (pending.current.has(messageId)) return;
      pending.current.add(messageId);

      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(async () => {
        const ids = [...pending.current];
        pending.current.clear();
        for (const id of ids) {
          try {
            const socket = getSocket();
            if (socket?.connected && socketStatus === "connected") {
              socket.emit(SOCKET_EVENTS.MESSAGE_READ_EMIT, { messageId: id });
            } else {
              await markMessageRead(id);
            }
          } catch {
            /* ignore */
          }
        }
      }, 500);
    },
    [socketStatus],
  );

  return { markRead };
}
