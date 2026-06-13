"use client";

import { useMemo } from "react";
import { useEnsureRoomMembership } from "@/features/chat/use-ensure-room-membership";
import { useRoomDetails } from "@/features/chat/use-room-details";
import { RenameRoomDialog } from "@/components/chat/rename-room-dialog";
import { useMessages } from "@/features/chat/use-messages";
import { useRoomSocket } from "@/features/chat/use-room-socket";
import { MessageList } from "@/components/chat/message-list";
import { ChatInput } from "@/components/chat/chat-input";
import { RoomMembers } from "@/components/chat/room-members";
import { InviteRoomActions } from "@/components/chat/invite-room-actions";
import { useAuthStore } from "@/stores/auth.store";
import { useRoomsStore } from "@/stores/rooms.store";

interface RoomViewProps {
  roomId: string;
}

export function RoomView({ roomId }: Readonly<RoomViewProps>) {
  const userId = useAuthStore((s) => s.user?.userId) ?? "";
  const room = useRoomsStore((s) => s.rooms.find((r) => r.id === roomId));
  const isRoomOwner = Boolean(userId && room?.ownerId && room.ownerId === userId);
  const { data, isLoading, hasNextPage, isFetchingNextPage, fetchNextPage } = useMessages(roomId);

  useEnsureRoomMembership(roomId);
  useRoomDetails(roomId);
  useRoomSocket(roomId);

  const messages = useMemo(() => {
    const pages = data?.pages ?? [];
    const all = pages.toReversed().flatMap((p) => p.items);
    const seen = new Set<string>();
    return all.filter((m) => {
      const key = m.clientId ?? m.id;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, [data]);

  return (
    <div className="flex h-full min-h-0 flex-col">
      <header className="flex items-center justify-between gap-4 border-b border-border bg-card/90 px-5 py-3.5">
        <div className="min-w-0">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            channel
          </p>
          <h2 className="truncate text-lg font-semibold tracking-tight">
            {room?.name ?? "untitled-room"}
          </h2>
          <p className="mt-0.5 truncate font-mono text-[11px] text-dev-cyan" title={roomId}>
            id:{roomId}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {isRoomOwner && (
            <RenameRoomDialog roomId={roomId} currentName={room?.name} />
          )}
          <InviteRoomActions roomId={roomId} roomName={room?.name} />
        </div>
      </header>
      <div className="flex min-h-0 flex-1">
        <div className="flex min-w-0 flex-1 flex-col">
          <MessageList
            messages={messages}
            currentUserId={userId}
            isLoading={isLoading}
            hasNextPage={hasNextPage}
            isFetchingNextPage={isFetchingNextPage}
            onLoadMore={() => {
              fetchNextPage();
            }}
          />
          <ChatInput roomId={roomId} />
        </div>
        <aside className="hidden w-52 shrink-0 border-l border-border/80 bg-sidebar/50 md:block">
          <div className="border-b border-border/80 px-3 py-2.5">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              {"// members"}
            </p>
          </div>
          <RoomMembers roomId={roomId} />
        </aside>
      </div>
    </div>
  );
}
