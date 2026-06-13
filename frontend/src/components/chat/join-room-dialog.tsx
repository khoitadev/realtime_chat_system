"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useJoinRoom } from "@/features/chat/use-join-room";
import { parseRoomIdFromInviteInput } from "@/lib/invite";

interface JoinRoomDialogProps {
  readonly defaultRoomId?: string;
  readonly defaultOpen?: boolean;
  readonly onOpenChange?: (open: boolean) => void;
}

export function JoinRoomDialog({
  defaultRoomId = "",
  defaultOpen = false,
  onOpenChange,
}: JoinRoomDialogProps) {
  const { joinById, loading, error, setError } = useJoinRoom();
  const [open, setOpen] = useState(defaultOpen);
  const [input, setInput] = useState(defaultRoomId);
  const [roomName, setRoomName] = useState("");

  function handleOpenChange(next: boolean) {
    setOpen(next);
    if (next) {
      setInput(defaultRoomId);
      setError("");
    }
    onOpenChange?.(next);
  }

  async function handleJoin() {
    const roomId = parseRoomIdFromInviteInput(input);
    if (!roomId) {
      setError("Link mời hoặc Room ID không hợp lệ.");
      return;
    }
    const ok = await joinById(roomId, roomName);
    if (ok) {
      handleOpenChange(false);
      setInput("");
      setRoomName("");
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline" className="w-full border-dashed font-mono text-xs uppercase tracking-wide">
          join invite
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Tham gia phòng</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="room-invite">Link mời hoặc Room ID</Label>
            <Input
              id="room-invite"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="https://.../join/uuid hoặc dán UUID"
            />
            <p className="text-xs text-muted-foreground">
              Dán link mời từ người tạo phòng hoặc Room ID (UUID).
            </p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="room-label">Tên hiển thị (tùy chọn)</Label>
            <Input id="room-label" value={roomName} onChange={(e) => setRoomName(e.target.value)} />
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <Button
            onClick={() => {
              handleJoin();
            }}
            disabled={loading || !input.trim()}
            className="w-full"
          >
            {loading ? "Đang tham gia..." : "Tham gia"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
