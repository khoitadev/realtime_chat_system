"use client";

import React, { useCallback, useEffect, useMemo, useRef } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import { MessageBubble } from "./message-bubble";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import type { Message } from "@/types/chat";
import { useMarkRead } from "@/features/chat/use-mark-read";
import { useUserProfiles } from "@/features/profile/use-user-profiles";
import { resolveDisplayName } from "@/lib/display-name";

interface MessageListProps {
  messages: Message[];
  currentUserId: string;
  isLoading: boolean;
  hasNextPage?: boolean;
  isFetchingNextPage?: boolean;
  onLoadMore: () => void;
}

function MessageListComponent({
  messages,
  currentUserId,
  isLoading,
  hasNextPage,
  isFetchingNextPage,
  onLoadMore,
}: MessageListProps) {
  const parentRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const { markRead } = useMarkRead();

  const senderIds = useMemo(
    () => [...new Set(messages.map((m) => m.senderId).filter((id) => id !== currentUserId))],
    [messages, currentUserId],
  );
  const profiles = useUserProfiles(senderIds);
  const useVirtual = messages.length > 100;

  // TanStack Virtual returns unstable refs; React Compiler skips memoization by design.
  // eslint-disable-next-line react-hooks/incompatible-library -- known @tanstack/react-virtual limitation
  const virtualizer = useVirtualizer({
    count: messages.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 72,
    overscan: 8,
    enabled: useVirtual,
  });

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  const handleVisible = useCallback(
    (message: Message) => {
      if (message.senderId !== currentUserId) {
        markRead(message.id);
      }
    },
    [currentUserId, markRead],
  );

  const items = useMemo(() => messages, [messages]);

  if (isLoading) {
    return (
      <div className="flex flex-1 flex-col gap-2 p-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-12 w-2/3" />
        ))}
      </div>
    );
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      {hasNextPage && (
        <div className="flex justify-center border-b border-border/40 p-2">
          <Button
            variant="ghost"
            size="sm"
            className="font-mono text-xs text-muted-foreground hover:text-primary"
            onClick={onLoadMore}
            disabled={isFetchingNextPage}
          >
            {isFetchingNextPage ? "fetching…" : "↑ load older messages"}
          </Button>
        </div>
      )}
      <div ref={parentRef} className="flex-1 overflow-y-auto overscroll-contain p-3 sm:p-4 md:p-6">
        {useVirtual ? (
          <div style={{ height: virtualizer.getTotalSize(), position: "relative" }}>
            {virtualizer.getVirtualItems().map((virtualRow) => {
              const message = items[virtualRow.index];
              return (
                <div
                  key={message.id}
                  ref={(el) => {
                    if (el) {
                      virtualizer.measureElement(el);
                      handleVisible(message);
                    }
                  }}
                  data-index={virtualRow.index}
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    transform: `translateY(${virtualRow.start}px)`,
                  }}
                  className="pb-3"
                >
                  <MessageBubble
                    message={message}
                    isOwn={message.senderId === currentUserId}
                    currentUserId={currentUserId}
                    senderLabel={resolveDisplayName(message.senderId, profiles)}
                  />
                </div>
              );
            })}
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((message) => (
              <div key={message.id} ref={() => handleVisible(message)}>
                <MessageBubble
                  message={message}
                  isOwn={message.senderId === currentUserId}
                  currentUserId={currentUserId}
                  senderLabel={resolveDisplayName(message.senderId, profiles)}
                />
              </div>
            ))}
          </div>
        )}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}

export const MessageList = React.memo(MessageListComponent);
