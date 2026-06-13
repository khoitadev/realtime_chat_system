"use client";

import { create } from "zustand";

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  roomId?: string;
  createdAt: string;
  read: boolean;
}

interface NotificationState {
  items: NotificationItem[];
  unreadCount: number;
  addNotification: (item: Omit<NotificationItem, "read">) => void;
  markAllRead: () => void;
}

export const useNotificationStore = create<NotificationState>((set) => ({
  items: [],
  unreadCount: 0,
  addNotification: (item) =>
    set((state) => ({
      items: [{ ...item, read: false }, ...state.items].slice(0, 50),
      unreadCount: state.unreadCount + 1,
    })),
  markAllRead: () =>
    set((state) => ({
      items: state.items.map((i) => ({ ...i, read: true })),
      unreadCount: 0,
    })),
}));
