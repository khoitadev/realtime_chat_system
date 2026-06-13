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
    <div className="border-t border-border bg-card/85 p-4">
      <div className="mb-2 flex items-center gap-2 font-mono text-[10px] text-muted-foreground">
        <span className="text-muted-foreground">→</span>
        <span>message.send</span>
        <span className="text-border">|</span>
        <span className="truncate text-dev-cyan">room:{roomId.slice(0, 8)}…</span>
      </div>
      <div className="flex gap-2">
        <div className="relative min-w-0 flex-1">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 font-mono text-sm text-muted-foreground">
            $
          </span>
          <Input
            ref={inputRef}
            className="border-border/80 bg-secondary/50 pl-7 font-mono text-sm focus-visible:ring-primary/50"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="content string…"
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
          />
        </div>
        <Button
          onClick={() => {
            handleSend();
          }}
          disabled={sendMessage.isPending || !content.trim()}
          className="shrink-0 gap-1.5 font-mono text-xs uppercase tracking-wide"
        >
          <Send className="h-3.5 w-3.5" />
          Send
        </Button>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="outline" size="icon" disabled className="shrink-0 border-dashed opacity-50">
              …
            </Button>
          </TooltipTrigger>
          <TooltipContent className="font-mono text-xs">typing.* — not implemented</TooltipContent>
        </Tooltip>
      </div>
    </div>
  );
}
