"use client";

import { useState, type SubmitEvent } from "react";
import { UserRound } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { updateMyProfile } from "@/services/api/profile.api";
import { useAuthStore } from "@/stores/auth.store";
import { useProfileStore } from "@/stores/profile.store";
import { writeAuthUserCookie } from "@/lib/auth-user-cookie";
import { fallbackDisplayName } from "@/lib/display-name";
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

export function ProfileSettingsDialog() {
  const user = useAuthStore((s) => s.user);
  const setUser = useAuthStore((s) => s.setUser);
  const mergeProfiles = useProfileStore((s) => s.mergeProfiles);
  const [open, setOpen] = useState(false);
  const [displayName, setDisplayName] = useState("");
  const [error, setError] = useState("");

  const mutation = useMutation({
    mutationFn: (name: string) => updateMyProfile(name),
    onSuccess: (profile) => {
      const nextUser = {
        userId: profile.id,
        email: profile.email,
        displayName: profile.displayName,
      };
      setUser(nextUser);
      writeAuthUserCookie(nextUser);
      mergeProfiles([profile]);
      setOpen(false);
      setError("");
    },
    onError: (err) => {
      if (isAxiosError(err)) {
        const msg =
          (err.response?.data as { message?: string | string[] })?.message ??
          err.message;
        const text = Array.isArray(msg) ? msg.join(", ") : msg;
        setError(text || "Không cập nhật được tên hiển thị.");
        return;
      }
      setError("Không cập nhật được tên hiển thị.");
    },
  });

  if (!user) return null;

  const defaultName =
    user.displayName ?? fallbackDisplayName(user.userId, user.email);

  function handleOpenChange(next: boolean) {
    setOpen(next);
    if (next) {
      setDisplayName(defaultName);
      setError("");
    }
  }

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = displayName.trim();
    if (trimmed.length < 2) {
      setError("Tên hiển thị tối thiểu 2 ký tự.");
      return;
    }
    mutation.mutate(trimmed);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="h-7 w-full justify-start gap-1.5 px-2 text-xs text-muted-foreground">
          <UserRound className="h-3.5 w-3.5" />
          Đổi tên hiển thị
        </Button>
      </DialogTrigger>
      <DialogContent>
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Tên hiển thị</DialogTitle>
            <DialogDescription>
              Người khác trong phòng chat sẽ thấy tên này thay cho mã user.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4 space-y-2">
            <Label htmlFor="display-name">Tên hiển thị</Label>
            <Input
              id="display-name"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              maxLength={32}
              autoFocus
            />
            <p className="text-xs text-muted-foreground truncate">{user.email}</p>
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
