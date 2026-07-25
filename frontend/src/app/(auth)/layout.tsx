import { AppLogo } from "@/components/layout/app-logo";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="dev-grid-bg relative flex min-h-screen">
      <div className="hidden w-[42%] flex-col justify-between border-r border-border/80 bg-sidebar p-10 lg:flex">
        <AppLogo />
        <div className="space-y-4 font-mono text-sm text-muted-foreground">
          <p className="text-dev-cyan">$ stack status</p>
          <ul className="space-y-1.5 border-l-2 border-border pl-4 text-xs leading-relaxed">
            <li>gateway :3000 — auth, ws, presence</li>
            <li>chat-service :3002 — rooms, messages</li>
            <li>socket.io namespace /chat</li>
          </ul>
        </div>
        <p className="font-mono text-[10px] text-muted-foreground/60">
          realtime-chat-system · learning project
        </p>
      </div>
      <div className="flex flex-1 items-center justify-center p-4 sm:p-6">{children}</div>
    </div>
  );
}
