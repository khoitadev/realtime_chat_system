import { Terminal } from "lucide-react";

export function AppLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex h-8 w-8 items-center justify-center rounded-md border border-border bg-secondary/60">
        <Terminal className="h-4 w-4 text-primary/80" />
      </div>
      {!compact && (
        <div className="min-w-0 leading-tight">
          <p className="font-mono text-sm font-semibold tracking-tight text-foreground">
            rt<span className="text-primary/90">chat</span>
          </p>
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            gateway / ws
          </p>
        </div>
      )}
    </div>
  );
}
