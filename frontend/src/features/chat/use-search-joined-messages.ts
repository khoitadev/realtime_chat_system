"use client";

import { useQuery } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { searchJoinedMessages } from "@/services/api/chat.api";
import { useDebouncedValue } from "@/features/chat/use-search-room-messages";

const DEBOUNCE_MS = 350;
const MIN_QUERY_LENGTH = 1;

export function useSearchJoinedMessages(query: string) {
  const debouncedQuery = useDebouncedValue(query.trim(), DEBOUNCE_MS);
  const enabled = debouncedQuery.length >= MIN_QUERY_LENGTH;

  const result = useQuery({
    queryKey: ["messages-search", "joined", debouncedQuery],
    queryFn: () => searchJoinedMessages(debouncedQuery),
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
