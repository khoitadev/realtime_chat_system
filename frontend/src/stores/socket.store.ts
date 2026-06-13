"use client";

import { create } from "zustand";

export type SocketStatus = "disconnected" | "connecting" | "connected" | "reconnecting";

interface SocketState {
  status: SocketStatus;
  connectedUserId: string | null;
  setStatus: (status: SocketStatus) => void;
  setConnectedUserId: (userId: string | null) => void;
}

export const useSocketStore = create<SocketState>((set) => ({
  status: "disconnected",
  connectedUserId: null,
  setStatus: (status) => set({ status }),
  setConnectedUserId: (connectedUserId) => set({ connectedUserId }),
}));
