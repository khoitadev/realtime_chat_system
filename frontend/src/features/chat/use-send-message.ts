"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { sendMessageHttp } from "@/services/api/chat.api";
import { getSocket } from "@/services/socket/socket.client";
import { SOCKET_EVENTS } from "@/services/socket/socket.events";
import { useAuthStore } from "@/stores/auth.store";
import { useSocketStore } from "@/stores/socket.store";
import type { Message } from "@/types/chat";
import { parseMessageFromWsAck } from "./parse-ws-response";
import {
  appendOptimisticMessage,
  messagesQueryKey,
  removeOptimisticMessage,
  replaceOptimisticMessage,
} from "./message-cache";
import type { InfiniteData } from "@tanstack/react-query";
import type { MessagesPage } from "@/types/chat";

const SOCKET_SEND_TIMEOUT_MS = 12_000;

function sendViaSocket(roomId: string, content: string): Promise<Message> {
  const socket = getSocket();
  if (!socket?.connected) {
    return Promise.reject(new Error("Socket not connected"));
  }

  return new Promise<Message>((resolve, reject) => {
    let settled = false;

    const finish = (fn: () => void) => {
      if (settled) return;
      settled = true;
      clearTimeout(timeout);
      socket.off(SOCKET_EVENTS.MESSAGE_SENT, onSent);
      fn();
    };

    const onSent = (msg: Message) => {
      if (msg.roomId !== roomId || msg.content !== content) return;
      finish(() => resolve(msg));
    };

    const timeout = setTimeout(() => {
      finish(() => reject(new Error("Socket timeout")));
    }, SOCKET_SEND_TIMEOUT_MS);

    socket.on(SOCKET_EVENTS.MESSAGE_SENT, onSent);

    socket.emit(SOCKET_EVENTS.MESSAGE_SEND, { roomId, content }, (response: unknown) => {
      try {
        const message = parseMessageFromWsAck(response);
        if (message) {
          finish(() => resolve(message));
        }
      } catch (err) {
        finish(() => reject(err instanceof Error ? err : new Error("Send failed")));
      }
    });
  });
}

export function useSendMessage(roomId: string) {
  const queryClient = useQueryClient();
  const userId = useAuthStore((s) => s.user?.userId);
  const socketStatus = useSocketStore((s) => s.status);

  return useMutation({
    mutationFn: async (content: string) => {
      const trimmed = content.trim();
      if (!trimmed) throw new Error("Empty message");

      const socket = getSocket();
      if (socket?.connected && socketStatus === "connected") {
        try {
          return await sendViaSocket(roomId, trimmed);
        } catch (err) {
          const message = err instanceof Error ? err.message : "";
          if (message.includes("Rate limit")) throw err;
          return sendMessageHttp(roomId, trimmed);
        }
      }
      return sendMessageHttp(roomId, trimmed);
    },
    onMutate: async (content) => {
      await queryClient.cancelQueries({ queryKey: messagesQueryKey(roomId) });
      const clientId = crypto.randomUUID();
      const optimistic: Message = {
        id: clientId,
        clientId,
        roomId,
        senderId: userId ?? "",
        content: content.trim(),
        createdAt: new Date().toISOString(),
        status: "pending",
      };

      queryClient.setQueryData<InfiniteData<MessagesPage>>(
        messagesQueryKey(roomId),
        (old) => appendOptimisticMessage(old, optimistic),
      );

      return { clientId };
    },
    onSuccess: (message, _content, context) => {
      if (!context?.clientId) return;
      queryClient.setQueryData<InfiniteData<MessagesPage>>(
        messagesQueryKey(roomId),
        (old) => replaceOptimisticMessage(old, context.clientId, message),
      );
    },
    onError: (err, _content, context) => {
      if (context?.clientId) {
        queryClient.setQueryData<InfiniteData<MessagesPage>>(
          messagesQueryKey(roomId),
          (old) => removeOptimisticMessage(old, context.clientId),
        );
      }
      const msg = err instanceof Error ? err.message : "";
      if (msg.includes("Rate limit")) {
        toast.error("Gửi quá nhanh — thử lại sau vài giây");
      } else if (msg.includes("Not a room member") || msg.includes("Forbidden")) {
        toast.error("Bạn chưa tham gia phòng này");
      } else {
        toast.error("Không gửi được tin nhắn");
      }
    },
  });
}
