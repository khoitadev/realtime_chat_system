"use client";

import { Button } from "@/components/ui/button";

interface ErrorFallbackProps {
  error?: Error;
  reset?: () => void;
}

export function ErrorFallback({ error, reset }: ErrorFallbackProps) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
      <h2 className="font-mono text-lg font-semibold text-destructive">[error]</h2>
      <p className="max-w-md font-mono text-sm text-muted-foreground">
        {error?.message ?? "unexpected runtime exception"}
      </p>
      {reset && (
        <Button onClick={reset} variant="outline">
          Thử lại
        </Button>
      )}
    </div>
  );
}
