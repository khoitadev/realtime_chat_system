"use client";

import { ErrorFallback } from "@/components/common/error-fallback";

export default function RoomError({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return <ErrorFallback error={error} reset={reset} />;
}
