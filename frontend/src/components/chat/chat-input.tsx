"use client";

import { useState, useCallback, useRef } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useSendMessage } from "@/features/chat/use-send-message";

interface ChatInputProps {
  readonly roomId: string;
}

export function ChatInput({ roomId }: ChatInputProps) {
  const [content, setContent] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const sendMessage = useSendMessage(roomId);

  const focusInput = useCallback(() => {
    requestAnimationFrame(() => inputRef.current?.focus());
  }, []);

  const handleSend = useCallback(async () => {
    const text = content.trim();
    if (!text || sendMessage.isPending) return;
    setContent("");
    try {
      await sendMessage.mutateAsync(text);
    } catch (err) {
      const message = err instanceof Error ? err.message : "";
      if (message.includes("Rate limit")) {
        setContent(text);
      }
    } finally {
      focusInput();
    }
  }, [content, sendMessage, focusInput]);

  return (
    <div className="safe-pb border-t border-border bg-card/85 p-2 sm:p-3 md:p-4">
      <div className="mb-1.5 hidden items-center gap-2 font-mono text-[10px] text-muted-foreground sm:flex">
        <span className="text-muted-foreground">→</span>
        <span>message.send</span>
        <span className="text-border">|</span>
        <span className="truncate text-dev-cyan">room:{roomId.slice(0, 8)}…</span>
      </div>
      <div className="flex gap-2">
        <div className="relative min-w-0 flex-1">
          <span className="pointer-events-none absolute left-3 top-1/2 hidden -translate-y-1/2 font-mono text-sm text-muted-foreground sm:block">
            $
          </span>
          <Input
            ref={inputRef}
            className="h-11 border-border/80 bg-secondary/50 font-mono text-sm focus-visible:ring-primary/50 sm:h-10 sm:pl-7"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Nhập tin nhắn…"
            enterKeyHint="send"
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                void handleSend();
              }
            }}
          />
        </div>
        <Button
          onClick={() => {
            void handleSend();
          }}
          disabled={sendMessage.isPending || !content.trim()}
          size="icon"
          className="h-11 w-11 shrink-0 sm:h-10 sm:w-auto sm:gap-1.5 sm:px-4 sm:font-mono sm:text-xs sm:uppercase sm:tracking-wide"
          aria-label="Gửi tin nhắn"
        >
          <Send className="h-4 w-4" />
          <span className="hidden sm:inline">Send</span>
        </Button>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              disabled
              className="hidden h-10 w-10 shrink-0 border-dashed opacity-50 md:inline-flex"
            >
              …
            </Button>
          </TooltipTrigger>
          <TooltipContent className="font-mono text-xs">typing.* — not implemented</TooltipContent>
        </Tooltip>
      </div>
    </div>
  );
}
