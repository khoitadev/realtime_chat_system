"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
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
import { toast } from "sonner";
import { createRoom } from "@/services/api/chat.api";
import { useRoomsStore } from "@/stores/rooms.store";
import { copyToClipboard, getRoomInviteUrl } from "@/lib/invite";

export function CreateRoomDialog() {
  const router = useRouter();
  const addRoom = useRoomsStore((s) => s.addRoom);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleCreate() {
    if (!name.trim()) return;
    setLoading(true);
    try {
      const room = await createRoom(name.trim());
      addRoom({
        id: room.id,
        name: room.name,
        ownerId: room.ownerId,
        joinedAt: new Date().toISOString(),
        unreadCount: 0,
      });
      setOpen(false);
      setName("");
      const inviteUrl = getRoomInviteUrl(room.id);
      const copied = await copyToClipboard(inviteUrl);
      if (copied) {
        toast.success("Đã tạo phòng và copy link mời", {
          description: "Gửi link cho người khác để họ vào phòng.",
        });
      } else {
        toast.success("Đã tạo phòng", {
          description: "Dùng nút「Mời vào phòng」để copy link.",
        });
      }
      router.push(`/rooms/${room.id}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" className="w-full font-mono text-xs uppercase tracking-wide">
          + new channel
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Tạo phòng chat</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="room-name">Tên phòng</Label>
            <Input id="room-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="General" />
          </div>
          <Button onClick={handleCreate} disabled={loading} className="w-full">
            {loading ? "Đang tạo..." : "Tạo"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
