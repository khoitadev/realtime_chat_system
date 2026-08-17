"use client";

import { useMemo } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useEnsureRoomMembership } from "@/features/chat/use-ensure-room-membership";
import { useRoomDetails } from "@/features/chat/use-room-details";
import { RenameRoomDialog } from "@/components/chat/rename-room-dialog";
import { useMessages } from "@/features/chat/use-messages";
import { useRoomSocket } from "@/features/chat/use-room-socket";
import { MessageList } from "@/components/chat/message-list";
import { ChatInput } from "@/components/chat/chat-input";
import { RoomMembers } from "@/components/chat/room-members";
import { InviteRoomActions } from "@/components/chat/invite-room-actions";
import { MembersSheet } from "@/components/chat/members-sheet";
import { MessageSearchDialog } from "@/components/chat/message-search-dialog";
import { Button } from "@/components/ui/button";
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
      <header className="flex items-center gap-2 border-b border-border bg-card/90 px-2 py-2.5 sm:gap-3 sm:px-4 sm:py-3.5 md:px-5">
        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9 shrink-0 md:hidden"
          asChild
        >
          <Link href="/" aria-label="Quay lại danh sách phòng">
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </Button>

        <div className="min-w-0 flex-1">
          <p className="hidden font-mono text-[10px] uppercase tracking-widest text-muted-foreground sm:block">
            channel
          </p>
          <h2 className="truncate text-base font-semibold tracking-tight sm:text-lg">
            {room?.name ?? "untitled-room"}
          </h2>
          <p
            className="mt-0.5 hidden truncate font-mono text-[11px] text-dev-cyan sm:block"
            title={roomId}
          >
            id:{roomId}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <MessageSearchDialog scope="room" roomId={roomId} />
          <MembersSheet roomId={roomId} />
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
              void fetchNextPage();
            }}
          />
          <ChatInput roomId={roomId} />
        </div>
        <aside className="hidden w-52 shrink-0 border-l border-border/80 bg-sidebar/50 xl:block">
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
