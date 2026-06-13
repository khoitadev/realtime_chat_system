"use client";

import { create } from "zustand";
import type { AuthUser } from "@/types/auth";
import { AUTH_USER_COOKIE } from "@/constants/cookies";

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  setUser: (user: AuthUser | null) => void;
  hydrateFromCookie: () => void;
  logout: () => void;
}

function readUserCookie(): AuthUser | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${AUTH_USER_COOKIE}=`));
  if (!match) return null;
  try {
    return JSON.parse(decodeURIComponent(match.split("=").slice(1).join("="))) as AuthUser;
  } catch {
    return null;
  }
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  setUser: (user) => set({ user, isAuthenticated: !!user }),
  hydrateFromCookie: () => {
    const user = readUserCookie();
    set({ user, isAuthenticated: !!user });
  },
  logout: () => set({ user: null, isAuthenticated: false }),
}));
