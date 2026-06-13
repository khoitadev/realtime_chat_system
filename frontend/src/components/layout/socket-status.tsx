"use client";

import { cn } from "@/lib/utils";
import { useSocketStore, type SocketStatus } from "@/stores/socket.store";

const labels: Record<SocketStatus, string> = {
  connected: "WS connected",
  connecting: "WS connecting",
  reconnecting: "WS reconnecting",
  disconnected: "WS offline",
};

const dotClass: Record<SocketStatus, string> = {
  connected: "bg-primary/80",
  connecting: "bg-dev-amber/80",
  reconnecting: "bg-dev-amber/80",
  disconnected: "bg-muted-foreground/40",
};

export function SocketStatus() {
  const status = useSocketStore((s) => s.status);

  return (
    <div
      className="inline-flex items-center gap-2 rounded-md border border-border/80 bg-secondary/50 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
      title={labels[status]}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", dotClass[status])} />
      <span>{labels[status]}</span>
    </div>
  );
}
