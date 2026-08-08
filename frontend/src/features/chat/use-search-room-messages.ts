"use client";

import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { searchRoomMessages } from "@/services/api/chat.api";

const DEBOUNCE_MS = 350;
const MIN_QUERY_LENGTH = 1;

export function useDebouncedValue<T>(value: T, delayMs: number): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = globalThis.setTimeout(() => setDebounced(value), delayMs);
    return () => globalThis.clearTimeout(timer);
  }, [value, delayMs]);

  return debounced;
}

export function useSearchRoomMessages(roomId: string, query: string) {
  const debouncedQuery = useDebouncedValue(query.trim(), DEBOUNCE_MS);
  const enabled = Boolean(roomId) && debouncedQuery.length >= MIN_QUERY_LENGTH;

  const result = useQuery({
    queryKey: ["messages-search", roomId, debouncedQuery],
    queryFn: () => searchRoomMessages(roomId, debouncedQuery),
    enabled,
    staleTime: 15_000,
    retry: (failureCount, error) => {
      if (isAxiosError(error) && error.response?.status === 503) return false;
      return failureCount < 1;
    },
  });

  return {
    ...result,
    debouncedQuery,
    isSearchEnabled: enabled,
  };
}
