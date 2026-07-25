"use client";

import { Link2, Copy } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { copyToClipboard, getRoomInviteUrl } from "@/lib/invite";

interface InviteRoomActionsProps {
  readonly roomId: string;
  readonly roomName?: string;
}

export function InviteRoomActions({ roomId, roomName }: InviteRoomActionsProps) {
  async function copyInviteLink() {
    const url = getRoomInviteUrl(roomId);
    const ok = await copyToClipboard(url);
    if (ok) {
      toast.success("Đã copy link mời", {
        description: "Gửi link cho người khác — họ đăng nhập rồi mở link để vào phòng.",
      });
    } else {
      toast.error("Không copy được. Hãy copy thủ công từ thanh địa chỉ.");
    }
  }

  async function copyRoomId() {
    const ok = await copyToClipboard(roomId);
    if (ok) {
      toast.success("Đã copy Room ID");
    } else {
      toast.error("Không copy được Room ID");
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="h-8 gap-2 px-2 font-mono text-xs uppercase tracking-wide sm:px-3"
          aria-label="Mời vào phòng"
        >
          <Link2 className="h-4 w-4 text-muted-foreground" />
          <span className="hidden sm:inline">invite</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56 bg-card">
        <DropdownMenuItem onClick={() => {
          copyInviteLink();
        }}>
          <Link2 className="mr-2 h-4 w-4" />
          Copy link mời
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => {
          copyRoomId();
        }}>
          <Copy className="mr-2 h-4 w-4" />
          Copy Room ID
        </DropdownMenuItem>
        {roomName && (
          <DropdownMenuItem disabled className="text-xs text-muted-foreground">
            Phòng: {roomName}
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
