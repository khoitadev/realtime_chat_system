"use client";

import { useEffect } from "react";
import { getMyProfile } from "@/services/api/profile.api";
import { useAuthStore } from "@/stores/auth.store";
import { useProfileStore } from "@/stores/profile.store";
import { writeAuthUserCookie } from "@/lib/auth-user-cookie";

export function useProfileBootstrap() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const user = useAuthStore((s) => s.user);
  const setUser = useAuthStore((s) => s.setUser);
  const mergeProfiles = useProfileStore((s) => s.mergeProfiles);
  const userId = user?.userId;
  const email = user?.email;
  const displayName = user?.displayName;

  useEffect(() => {
    if (!isAuthenticated) return;

    const bootstrapProfile = async () => {
      try {
        const profile = await getMyProfile();
        mergeProfiles([profile]);
        const nextUser = {
          userId: profile.id,
          email: profile.email,
          displayName: profile.displayName,
        };
        setUser(nextUser);
        writeAuthUserCookie(nextUser);
      } catch {
        if (userId && email && displayName) {
          mergeProfiles([
            {
              id: userId,
              email,
              displayName,
            },
          ]);
        }
      }
    };

    bootstrapProfile();
  }, [isAuthenticated, setUser, mergeProfiles, userId, email, displayName]);
}
