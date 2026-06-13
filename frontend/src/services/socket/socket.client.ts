"use client";

import { io, type Socket } from "socket.io-client";
import { WS_URL } from "@/constants/env";

let socket: Socket | null = null;

export function getSocket(): Socket | null {
  return socket;
}

export function createSocket(token: string): Socket {
  if (socket?.connected) {
    socket.disconnect();
  }

  socket = io(`${WS_URL}/chat`, {
    auth: { token },
    autoConnect: false,
    reconnection: true,
    reconnectionAttempts: 10,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
  });

  return socket;
}

export function destroySocket() {
  if (socket) {
    socket.removeAllListeners();
    socket.disconnect();
    socket = null;
  }
}
