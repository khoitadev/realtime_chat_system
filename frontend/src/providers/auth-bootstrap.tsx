"use client";

import { useEffect } from "react";
import { useAuthStore } from "@/stores/auth.store";
import { useProfileBootstrap } from "@/features/profile/use-profile-bootstrap";

export function AuthBootstrap() {
  const hydrate = useAuthStore((s) => s.hydrateFromCookie);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useProfileBootstrap();

  return null;
}
