"use client";

import { create } from "zustand";
import type { UserProfile } from "@/types/profile";

interface ProfileState {
  byId: Record<string, UserProfile>;
  mergeProfiles: (users: UserProfile[]) => void;
  getProfile: (userId: string) => UserProfile | undefined;
}

export const useProfileStore = create<ProfileState>((set, get) => ({
  byId: {},
  mergeProfiles: (users) =>
    set((state) => {
      const next = { ...state.byId };
      for (const u of users) {
        next[u.id] = u;
      }
      return { byId: next };
    }),
  getProfile: (userId) => get().byId[userId],
}));
