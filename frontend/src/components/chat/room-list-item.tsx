"use client";

import React from "react";
import Link from "next/link";
import { Hash } from "lucide-react";
import { cn } from "@/lib/utils";
import type { StoredRoom } from "@/types/chat";

interface RoomListItemProps {
  room: StoredRoom;
  isActive: boolean;
}

function RoomListItemComponent({ room, isActive }: RoomListItemProps) {
  return (
    <Link
      href={`/rooms/${room.id}`}
      className={cn(
        "group block min-h-11 rounded-md border px-3 py-2.5 text-sm transition-all active:bg-accent/60 sm:min-h-0",
        isActive
          ? "border-border bg-accent/80 shadow-[inset_2px_0_0_0_hsl(var(--primary)/0.5)]"
          : "border-transparent hover:border-border hover:bg-accent/40",
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="flex min-w-0 items-center gap-1.5 truncate font-medium">
          <Hash className="h-3.5 w-3.5 shrink-0 text-muted-foreground group-hover:text-primary" />
          {room.name}
        </span>
        {(room.unreadCount ?? 0) > 0 && (
          <span className="flex h-5 min-w-5 shrink-0 items-center justify-center rounded bg-secondary px-1 font-mono text-[10px] text-muted-foreground">
            {room.unreadCount}
          </span>
        )}
      </div>
      {room.lastPreview && (
        <p className="mt-1 truncate pl-5 font-mono text-[11px] text-muted-foreground">
          {room.lastPreview}
        </p>
      )}
    </Link>
  );
}

export const RoomListItem = React.memo(RoomListItemComponent);
