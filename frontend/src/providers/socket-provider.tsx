"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { createSocket, destroySocket, getSocket } from "@/services/socket/socket.client";
import { onSocketEvent } from "@/services/socket/socket.handlers";
import { SOCKET_EVENTS } from "@/services/socket/socket.events";
import { getWsCredentials } from "@/services/api/auth.api";
import { useAuthStore } from "@/stores/auth.store";
import { useSocketStore } from "@/stores/socket.store";
import { useGlobalSocketEvents } from "@/features/websocket/use-global-socket-events";

export function SocketProvider({ children }: { children: React.ReactNode }) {
  useGlobalSocketEvents();
  const pathname = usePathname();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const setStatus = useSocketStore((s) => s.setStatus);
  const setConnectedUserId = useSocketStore((s) => s.setConnectedUserId);
  const pingRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const connectedRef = useRef(false);

  // Chỉ ngắt socket khi vào trang auth (không reconnect mỗi lần đổi /rooms/...)
  useEffect(() => {
    const isAuthPage = pathname === "/login" || pathname === "/register";
    if (!isAuthPage || !connectedRef.current) return;

    destroySocket();
    connectedRef.current = false;
    setStatus("disconnected");
    setConnectedUserId(null);
    if (pingRef.current) {
      clearInterval(pingRef.current);
      pingRef.current = null;
    }
  }, [pathname, setStatus, setConnectedUserId]);

  useEffect(() => {
    if (!isAuthenticated) {
      destroySocket();
      connectedRef.current = false;
      setStatus("disconnected");
      setConnectedUserId(null);
      if (pingRef.current) {
        clearInterval(pingRef.current);
        pingRef.current = null;
      }
      return;
    }

    const isAuthPage = pathname === "/login" || pathname === "/register";
    if (isAuthPage) return;

    if (connectedRef.current && getSocket()?.connected) {
      return;
    }

    let cancelled = false;

    async function connect() {
      setStatus("connecting");
      try {
        const { token } = await getWsCredentials();
        if (cancelled) return;

        const socket = createSocket(token);

        socket.on("connect", () => {
          setStatus("connected");
          connectedRef.current = true;
        });
        socket.on("disconnect", () => {
          setStatus("disconnected");
          connectedRef.current = false;
        });
        socket.on("reconnect_attempt", () => setStatus("reconnecting"));
        socket.on("connect_error", async () => {
          try {
            await fetch("/api/auth/refresh", { method: "POST" });
            const { token: newToken } = await getWsCredentials();
            socket.auth = { token: newToken };
            socket.connect();
          } catch {
            setStatus("disconnected");
            connectedRef.current = false;
          }
        });

        onSocketEvent(socket, SOCKET_EVENTS.CONNECTED, (data: { userId: string }) => {
          setConnectedUserId(data.userId);
        });

        socket.connect();

        if (pingRef.current) clearInterval(pingRef.current);
        pingRef.current = setInterval(() => {
          const s = getSocket();
          if (s?.connected) {
            s.emit(SOCKET_EVENTS.PING);
          }
        }, 30_000);
      } catch {
        setStatus("disconnected");
        connectedRef.current = false;
      }
    }

    connect();

    return () => {
      cancelled = true;
    };
  }, [isAuthenticated, pathname, setStatus, setConnectedUserId]);

  return <>{children}</>;
}
