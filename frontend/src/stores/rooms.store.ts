"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { StoredRoom } from "@/types/chat";

interface RoomsState {
  rooms: StoredRoom[];
  activeRoomId: string | null;
  hydratedFromServer: boolean;
  addRoom: (room: StoredRoom) => void;
  /** Replace sidebar with server membership; keep local unread/preview. */
  syncFromServer: (rooms: StoredRoom[]) => void;
  clearRooms: () => void;
  setActiveRoom: (roomId: string | null) => void;
  updateRoom: (roomId: string, patch: Partial<StoredRoom>) => void;
  clearUnread: (roomId: string) => void;
  incrementUnread: (roomId: string, preview: string) => void;
}

export const useRoomsStore = create<RoomsState>()(
  persist(
    (set, get) => ({
      rooms: [],
      activeRoomId: null,
      hydratedFromServer: false,
      addRoom: (room) =>
        set((state) => {
          if (state.rooms.some((r) => r.id === room.id)) return state;
          return { rooms: [room, ...state.rooms] };
        }),
      syncFromServer: (rooms) =>
        set((state) => {
          const localById = new Map(state.rooms.map((r) => [r.id, r]));
          const merged = rooms.map((room) => {
            const local = localById.get(room.id);
            return {
              ...room,
              lastPreview: local?.lastPreview ?? room.lastPreview,
              unreadCount: local?.unreadCount ?? room.unreadCount,
            };
          });
          return { rooms: merged, hydratedFromServer: true };
        }),
      clearRooms: () =>
        set({ rooms: [], activeRoomId: null, hydratedFromServer: false }),
      setActiveRoom: (roomId) => set({ activeRoomId: roomId }),
      updateRoom: (roomId, patch) =>
        set((state) => ({
          rooms: state.rooms.map((r) => (r.id === roomId ? { ...r, ...patch } : r)),
        })),
      clearUnread: (roomId) => get().updateRoom(roomId, { unreadCount: 0 }),
      incrementUnread: (roomId, preview) =>
        set((state) => ({
          rooms: state.rooms.map((r) =>
            r.id === roomId
              ? {
                  ...r,
                  lastPreview: preview,
                  unreadCount: (r.unreadCount ?? 0) + 1,
                }
              : r,
          ),
        })),
    }),
    {
      name: "chat-rooms-registry",
      partialize: (state) => ({
        rooms: state.rooms,
        activeRoomId: state.activeRoomId,
      }),
    },
  ),
);
