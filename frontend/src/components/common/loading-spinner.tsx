export function LoadingSpinner() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary/50 border-t-transparent" />
      <p className="font-mono text-xs text-muted-foreground animate-pulse">loading…</p>
    </div>
  );
}
