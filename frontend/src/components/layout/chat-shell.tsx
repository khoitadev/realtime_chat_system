"use client";

import { usePathname, useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { RoomList } from "@/components/chat/room-list";
import { NotificationBell } from "@/components/notification/notification-bell";
import { ConnectionBanner } from "@/components/layout/connection-banner";
import { AppLogo } from "@/components/layout/app-logo";
import { SocketStatus } from "@/components/layout/socket-status";
import { Button } from "@/components/ui/button";
import { logout } from "@/services/api/auth.api";
import { useAuthStore } from "@/stores/auth.store";
import { useRoomsStore } from "@/stores/rooms.store";
import { destroySocket } from "@/services/socket/socket.client";
import { ProfileSettingsDialog } from "@/components/chat/profile-settings-dialog";
import { fallbackDisplayName } from "@/lib/display-name";
import { cn } from "@/lib/utils";
import { useSyncJoinedRooms } from "@/features/chat/use-sync-joined-rooms";

interface ChatShellProps {
  children: React.ReactNode;
}

export function ChatShell({ children }: Readonly<ChatShellProps>) {
  const pathname = usePathname();
  const router = useRouter();
  const activeMatch = /^\/rooms\/([^/]+)/.exec(pathname);
  const activeRoomId = activeMatch?.[1];
  const showChatPane = Boolean(activeRoomId) || pathname.startsWith("/join/");
  const user = useAuthStore((s) => s.user);
  const logoutStore = useAuthStore((s) => s.logout);
  const clearRooms = useRoomsStore((s) => s.clearRooms);

  useSyncJoinedRooms();

  async function handleLogout() {
    try {
      await logout();
    } finally {
      destroySocket();
      clearRooms();
      logoutStore();
      router.push("/login");
      router.refresh();
    }
  }

  return (
    <div className="dev-grid-bg flex h-dvh max-h-dvh flex-col overflow-hidden">
      <ConnectionBanner />
      <div className="flex min-h-0 flex-1">
        <aside
          className={cn(
            "flex w-full shrink-0 flex-col border-r border-border bg-sidebar md:w-[280px] lg:w-[300px]",
            showChatPane ? "hidden md:flex" : "flex",
          )}
        >
          <div className="space-y-3 border-b border-border/80 p-3 sm:p-4">
            <div className="flex items-start justify-between gap-2">
              <AppLogo />
              <div className="flex shrink-0 items-center gap-0.5">
                <NotificationBell />
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-muted-foreground hover:text-foreground"
                  onClick={() => {
                    void handleLogout();
                  }}
                  title="Đăng xuất"
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <SocketStatus />
            {user && (
              <div className="space-y-1 rounded-md border border-border bg-secondary/70 px-2.5 py-2">
                <p className="truncate text-sm font-medium">
                  {user.displayName ?? fallbackDisplayName(user.userId, user.email)}
                </p>
                <p className="truncate text-xs text-muted-foreground">{user.email}</p>
                <ProfileSettingsDialog />
              </div>
            )}
          </div>
          <div className="px-3 pt-3">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              {"// rooms"}
            </p>
          </div>
          <div className="min-h-0 flex-1">
            <RoomList activeRoomId={activeRoomId} />
          </div>
        </aside>
        <main
          className={cn(
            "min-w-0 flex-1 flex-col bg-panel/30",
            showChatPane ? "flex" : "hidden md:flex",
          )}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
