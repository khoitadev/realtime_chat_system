"use client";

import { useMemo, useState, type ReactNode } from "react";
import { isAxiosError } from "axios";
import { Search } from "lucide-react";
import { useSearchRoomMessages } from "@/features/chat/use-search-room-messages";
import { useUserProfiles } from "@/features/profile/use-user-profiles";
import { resolveDisplayName } from "@/lib/display-name";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";

interface MessageSearchDialogProps {
  readonly roomId: string;
}

/** Disable Geist Mono coding ligatures that glitch around `=` / `==` / `!=`. */
const NO_LIGA =
  "[font-feature-settings:normal] [font-variant-ligatures:none]" as const;

/** Renders ES highlight fragments that only use `<em>` wrappers. */
function HighlightSnippet({ text }: Readonly<{ text: string }>) {
  const nodes = useMemo(() => {
    const parts = text.split(/(<\/?em>)/i);
    const out: ReactNode[] = [];
    let emphasize = false;
    for (const [index, part] of parts.entries()) {
      if (/^<em>$/i.test(part)) {
        emphasize = true;
        continue;
      }
      if (/^<\/em>$/i.test(part)) {
        emphasize = false;
        continue;
      }
      if (!part) continue;
      out.push(
        emphasize ? (
          <mark
            key={`h-${index}`}
            className="rounded-sm bg-primary/25 px-0.5 text-foreground"
          >
            {part}
          </mark>
        ) : (
          <span key={`t-${index}`}>{part}</span>
        ),
      );
    }
    return out;
  }, [text]);

  return (
    <p className={`whitespace-pre-wrap break-words text-sm leading-relaxed ${NO_LIGA}`}>
      {nodes}
    </p>
  );
}

export function MessageSearchDialog({ roomId }: MessageSearchDialogProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { data, isFetching, isError, error, isSearchEnabled, debouncedQuery } =
    useSearchRoomMessages(roomId, open ? query : "");

  const senderIds = useMemo(
    () => (data?.items ?? []).map((item) => item.senderId),
    [data?.items],
  );
  const profiles = useUserProfiles(senderIds);
  const hasHits = (data?.items.length ?? 0) > 0;

  function handleOpenChange(next: boolean) {
    setOpen(next);
    if (!next) setQuery("");
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="h-8 gap-1.5 px-2 text-xs sm:px-3"
          aria-label="Tìm tin nhắn trong phòng"
          title="Tìm tin nhắn"
        >
          <Search className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Search</span>
        </Button>
      </DialogTrigger>
      <DialogContent
        className={`flex max-h-[85dvh] flex-col gap-0 overflow-hidden p-0 font-sans sm:max-w-lg ${NO_LIGA}`}
      >
        <DialogHeader className="border-b border-border px-4 py-3 text-left">
          <DialogTitle className={`font-mono text-sm uppercase tracking-wide ${NO_LIGA}`}>
            Search messages
          </DialogTitle>
          <p className={`font-mono text-[11px] text-muted-foreground ${NO_LIGA}`}>
            {"// tìm theo từ hoặc chuỗi ký tự trong phòng"}
          </p>
        </DialogHeader>

        <div className="border-b border-border px-4 py-3">
          <label className="sr-only" htmlFor="room-message-search">
            Từ khóa tìm kiếm
          </label>
          <div className="relative">
            <span
              className={`pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 font-mono text-xs text-muted-foreground ${NO_LIGA}`}
            >
              $
            </span>
            <Input
              id="room-message-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="từ khóa hoặc chuỗi ký tự…"
              className={`h-10 pl-7 font-mono text-sm ${NO_LIGA}`}
              autoFocus
              autoComplete="off"
              spellCheck={false}
            />
          </div>
        </div>

        <ScrollArea className="min-h-0 flex-1">
          <div className="space-y-2 p-3">
            {!isSearchEnabled && (
              <p className="px-1 py-6 text-center text-xs text-muted-foreground">
                Nhập từ khóa để tìm trong phòng này.
              </p>
            )}
            {isSearchEnabled && isFetching && (
              <p className="px-1 py-6 text-center text-xs text-muted-foreground">
                Đang tìm…
              </p>
            )}
            {isSearchEnabled && isError && (
              <p className="px-1 py-6 text-center text-xs text-muted-foreground">
                {isAxiosError(error) && error.response?.status === 503
                  ? "Search tạm không khả dụng (Elasticsearch)."
                  : "Không tìm được tin nhắn. Thử lại."}
              </p>
            )}
            {isSearchEnabled && !isFetching && !isError && !hasHits && (
              <p className="px-1 py-6 text-center text-xs text-muted-foreground">
                Không có kết quả cho{" "}
                <code
                  className={`rounded bg-secondary px-1 py-0.5 font-mono text-[11px] ${NO_LIGA}`}
                >
                  {debouncedQuery}
                </code>
                .
              </p>
            )}

            {isSearchEnabled &&
              !isFetching &&
              !isError &&
              data?.items.map((hit) => (
                <article
                  key={hit.messageId}
                  className="rounded-md border border-border bg-card/80 px-3 py-2.5"
                >
                  <div className="mb-1.5 flex items-baseline justify-between gap-2">
                    <span className="truncate text-xs font-medium text-muted-foreground">
                      {resolveDisplayName(hit.senderId, profiles)}
                    </span>
                    <time
                      className={`shrink-0 font-mono text-[10px] text-muted-foreground ${NO_LIGA}`}
                      dateTime={hit.createdAt}
                      suppressHydrationWarning
                    >
                      {new Date(hit.createdAt).toLocaleString("vi-VN", {
                        hour: "2-digit",
                        minute: "2-digit",
                        day: "2-digit",
                        month: "2-digit",
                      })}
                    </time>
                  </div>
                  {hit.highlight ? (
                    <HighlightSnippet text={hit.highlight} />
                  ) : (
                    <p
                      className={`whitespace-pre-wrap break-words text-sm leading-relaxed ${NO_LIGA}`}
                    >
                      {hit.content}
                    </p>
                  )}
                </article>
              ))}

            {hasHits && (
              <p
                className={`px-1 pb-1 text-center font-mono text-[10px] text-muted-foreground ${NO_LIGA}`}
              >
                {data?.total} hit{(data?.total ?? 0) === 1 ? "" : "s"}
              </p>
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
