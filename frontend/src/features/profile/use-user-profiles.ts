"use client";

import { useEffect, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { lookupUsers } from "@/services/api/profile.api";
import { useProfileStore } from "@/stores/profile.store";

export function useUserProfiles(userIds: string[]) {
  const mergeProfiles = useProfileStore((s) => s.mergeProfiles);
  const byId = useProfileStore((s) => s.byId);

  const missing = useMemo(() => {
    const unique = [...new Set(userIds.filter(Boolean))];
    return unique.filter((id) => !byId[id]);
  }, [userIds, byId]);

  const sortedMissing = useMemo(
    () => [...missing].sort((a, b) => a.localeCompare(b)),
    [missing],
  );

  const { data } = useQuery({
    queryKey: ["user-profiles", sortedMissing.join(",")],
    queryFn: () => lookupUsers(missing),
    enabled: missing.length > 0,
    staleTime: 60_000,
  });

  useEffect(() => {
    if (data?.length) mergeProfiles(data);
  }, [data, mergeProfiles]);

  return byId;
}
