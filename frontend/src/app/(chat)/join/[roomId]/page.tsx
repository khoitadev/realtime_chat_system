"use client";

import { useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { LoadingSpinner } from "@/components/common/loading-spinner";
import { Button } from "@/components/ui/button";
import { useJoinRoom } from "@/features/chat/use-join-room";
import { isValidRoomId } from "@/lib/invite";

export default function JoinRoomPage() {
  const params = useParams<{ roomId: string }>();
  const roomId = params.roomId;
  const router = useRouter();
  const { joinById, error } = useJoinRoom();
  const [failed, setFailed] = useState(false);
  const started = useRef(false);

  useEffect(() => {
    if (!roomId || !isValidRoomId(roomId)) return;

    if (started.current) return;
    started.current = true;

    let cancelled = false;

    async function run() {
      const ok = await joinById(roomId);
      if (cancelled) return;
      if (ok) {
        router.replace(`/rooms/${roomId}`);
      } else {
        setFailed(true);
      }
    }

    run();

    return () => {
      cancelled = true;
    };
  }, [roomId, router, joinById]);

  if (!roomId || !isValidRoomId(roomId)) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
        <p className="text-sm text-destructive">Link mời không hợp lệ.</p>
        <Button variant="outline" onClick={() => router.push("/")}>
          Về trang chủ
        </Button>
      </div>
    );
  }

  if (failed) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
        <p className="text-sm text-destructive">{error || "Không thể tham gia phòng."}</p>
        <Button variant="outline" onClick={() => router.push("/")}>
          Về trang chủ
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-2 p-8 text-center">
      <LoadingSpinner />
      <p className="font-mono text-xs text-muted-foreground">room.join() executing…</p>
    </div>
  );
}
