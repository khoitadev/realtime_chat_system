"use client";

import { AlertTriangle, Wifi, WifiOff } from "lucide-react";
import { useSocketStore } from "@/stores/socket.store";

export function ConnectionBanner() {
  const status = useSocketStore((s) => s.status);

  if (status === "connected") return null;

  const isLoading = status === "connecting" || status === "reconnecting";

  return (
    <div className="flex items-center justify-center gap-2 border-b border-border bg-secondary/80 px-4 py-2 font-mono text-xs text-dev-amber">
      {isLoading ? <Wifi className="h-3.5 w-3.5 animate-pulse" /> : <WifiOff className="h-3.5 w-3.5" />}
      <span>
        {status === "connecting" && "[ws] connecting…"}
        {status === "reconnecting" && "[ws] reconnecting…"}
        {status === "disconnected" && "[ws] offline — fallback HTTP"}
      </span>
      {!isLoading && <AlertTriangle className="h-3.5 w-3.5 opacity-70" />}
    </div>
  );
}
