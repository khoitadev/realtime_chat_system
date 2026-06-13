"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { getMessages } from "@/services/api/chat.api";
import { messagesQueryKey } from "./message-cache";

export function useMessages(roomId: string) {
  return useInfiniteQuery({
    queryKey: messagesQueryKey(roomId),
    queryFn: ({ pageParam }) => getMessages(roomId, pageParam as string | undefined),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
    enabled: !!roomId,
  });
}
