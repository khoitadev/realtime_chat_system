"use client";

import { useQuery } from "@tanstack/react-query";
import { getRoomMembers, getPresence } from "@/services/api/chat.api";
import { useAuthStore } from "@/stores/auth.store";
import { useUserProfiles } from "@/features/profile/use-user-profiles";
import { resolveDisplayName } from "@/lib/display-name";

interface RoomMembersProps {
  roomId: string;
}

export function RoomMembers({ roomId }: Readonly<RoomMembersProps>) {
  const currentUserId = useAuthStore((s) => s.user?.userId);

  const { data: members = [] } = useQuery({
    queryKey: ["members", roomId],
    queryFn: () => getRoomMembers(roomId),
    refetchInterval: 10_000,
  });

  const allMemberIds = members.map((m) => m.userId);
  const profiles = useUserProfiles(allMemberIds);
  const memberIds = allMemberIds.filter((id) => id !== currentUserId);

  const presenceQueries = useQuery({
    queryKey: ["presence", roomId, memberIds.join(",")],
    queryFn: async () => {
      const results = await Promise.all(
        memberIds.map(async (userId) => {
          try {
            return await getPresence(userId);
          } catch {
            return { userId, online: false };
          }
        }),
      );
      return results;
    },
    enabled: memberIds.length > 0,
    refetchInterval: 10_000,
  });

  const onlineMap = new Map(presenceQueries.data?.map((p) => [p.userId, p.online]) ?? []);

  return (
    <div className="space-y-1 p-2">
      {members.map((m) => {
        const isSelf = m.userId === currentUserId;
        const online = onlineMap.get(m.userId);
        return (
          <div
            key={m.userId}
            className="flex items-center gap-2 rounded-md border border-transparent px-2 py-1.5 text-sm hover:border-border/60 hover:bg-accent/30"
          >
            <span
              className={`h-2 w-2 shrink-0 rounded-full ${
                isSelf || online ? "bg-primary/70" : "bg-muted-foreground/25"
              }`}
            />
            <span className="min-w-0 flex-1 truncate text-[11px] text-foreground">
              {isSelf
                ? `${resolveDisplayName(m.userId, profiles, useAuthStore.getState().user?.email)} (bạn)`
                : resolveDisplayName(m.userId, profiles)}
            </span>
            {isSelf && (
              <span className="font-mono text-[9px] uppercase text-dev-cyan">self</span>
            )}
          </div>
        );
      })}
      {members.length === 0 && (
        <p className="px-2 py-4 font-mono text-[11px] text-muted-foreground">{"// empty"}</p>
      )}
    </div>
  );
}
