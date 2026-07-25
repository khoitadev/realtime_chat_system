"use client";

import { useState, type SubmitEvent } from "react";
import { Pencil } from "lucide-react";
import { isAxiosError } from "axios";
import { useMutation } from "@tanstack/react-query";
import { updateRoomName } from "@/services/api/chat.api";
import { useRoomsStore } from "@/stores/rooms.store";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface RenameRoomDialogProps {
  roomId: string;
  currentName?: string;
}

export function RenameRoomDialog({ roomId, currentName }: Readonly<RenameRoomDialogProps>) {
  const updateRoom = useRoomsStore((s) => s.updateRoom);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(currentName ?? "");
  const [error, setError] = useState("");

  const mutation = useMutation({
    mutationFn: (nextName: string) => updateRoomName(roomId, nextName),
    onSuccess: (room) => {
      updateRoom(roomId, { name: room.name });
      setOpen(false);
      setError("");
    },
    onError: (err) => {
      if (isAxiosError(err) && err.response?.status === 403) {
        setError("Chỉ chủ phòng mới được đổi tên.");
        return;
      }
      setError("Không đổi được tên phòng. Thử lại.");
    },
  });

  function handleOpenChange(next: boolean) {
    setOpen(next);
    if (next) {
      setName(currentName ?? "");
      setError("");
    }
  }

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = name.trim();
    if (trimmed.length < 2) {
      setError("Tên phòng tối thiểu 2 ký tự.");
      return;
    }
    mutation.mutate(trimmed);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="h-8 gap-1.5 px-2 text-xs sm:px-3"
          aria-label="Đổi tên phòng"
        >
          <Pencil className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Đổi tên</span>
        </Button>
      </DialogTrigger>
      <DialogContent>
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Đổi tên phòng</DialogTitle>
            <DialogDescription>
              Tên mới áp dụng ngay cho mọi thành viên đang trong phòng (realtime).
            </DialogDescription>
          </DialogHeader>
          <div className="py-4 space-y-2">
            <Label htmlFor="room-name">Tên phòng</Label>
            <Input
              id="room-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={64}
              autoFocus
            />
            {error && <p className="text-xs text-destructive">{error}</p>}
          </div>
          <DialogFooter>
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
              Hủy
            </Button>
            <Button type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? "Đang lưu…" : "Lưu"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
