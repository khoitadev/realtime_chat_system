"use client";

import { useShallow } from "zustand/react/shallow";
import { useRoomsStore } from "@/stores/rooms.store";
import { RoomListItem } from "./room-list-item";
import { CreateRoomDialog } from "./create-room-dialog";
import { JoinRoomDialog } from "./join-room-dialog";
import { MessageSearchDialog } from "./message-search-dialog";
import { ScrollArea } from "@/components/ui/scroll-area";

interface RoomListProps {
  readonly activeRoomId?: string;
}

export function RoomList({ activeRoomId }: RoomListProps) {
  const rooms = useRoomsStore(useShallow((s) => s.rooms));

  return (
    <div className="flex h-full min-h-0 flex-col gap-3 px-3 pb-3">
      <CreateRoomDialog />
      <JoinRoomDialog />
      <MessageSearchDialog scope="joined" />
      <ScrollArea className="min-h-0 flex-1">
        <div className="space-y-1">
          {rooms.length === 0 && (
            <p className="px-2 py-6 text-center font-mono text-[11px] leading-relaxed text-muted-foreground">
              {"// no channels"}
              <br />
              create or join via invite
            </p>
          )}
          {rooms.map((room) => (
            <RoomListItem key={room.id} room={room} isActive={room.id === activeRoomId} />
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
