"use client";

import { useState } from "react";
import { Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { RoomMembers } from "@/components/chat/room-members";

interface MembersSheetProps {
  readonly roomId: string;
}

/** Mobile/tablet: members list in a dialog sheet. Desktop uses the side panel. */
export function MembersSheet({ roomId }: MembersSheetProps) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8 shrink-0 xl:hidden"
          title="Thành viên"
          aria-label="Thành viên phòng"
        >
          <Users className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="flex max-h-[85dvh] flex-col gap-0 overflow-hidden p-0 sm:max-w-sm">
        <DialogHeader className="border-b border-border px-4 py-3 text-left">
          <DialogTitle className="font-mono text-sm uppercase tracking-wide">
            Members
          </DialogTitle>
        </DialogHeader>
        <div className="min-h-0 flex-1 overflow-y-auto p-2">
          <RoomMembers roomId={roomId} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
