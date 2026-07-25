"use client";

import React from "react";
import { cn } from "@/lib/utils";
import type { Message } from "@/types/chat";
import { Check, CheckCheck, Clock } from "lucide-react";

interface MessageBubbleProps {
  message: Message;
  isOwn: boolean;
  currentUserId: string;
  senderLabel?: string;
}

function MessageBubbleComponent({
  message,
  isOwn,
  currentUserId,
  senderLabel,
}: MessageBubbleProps) {
  const readByOthers = message.reads?.some((r) => r.userId !== message.senderId);
  const readByMe = message.reads?.some((r) => r.userId === currentUserId);

  return (
    <div className={cn("flex flex-col gap-1", isOwn ? "items-end" : "items-start")}>
      {!isOwn && senderLabel && (
        <span className="text-[11px] font-medium text-muted-foreground">{senderLabel}</span>
      )}
      <div
        className={cn(
          "max-w-[min(88%,42rem)] rounded-md border px-3 py-2 text-sm shadow-sm sm:max-w-[min(75%,42rem)]",
          isOwn
            ? "border-primary/40 bg-primary/14 text-foreground"
            : "border-border bg-card",
          message.status === "pending" && "opacity-70",
          message.status === "failed" && "opacity-50 line-through border-destructive/40",
        )}
      >
        <p className="whitespace-pre-wrap break-words leading-relaxed">{message.content}</p>
        <div
          className={cn(
            "mt-1.5 flex items-center gap-1.5 font-mono text-[10px] text-muted-foreground",
            isOwn ? "justify-end" : "justify-start",
          )}
        >
          {message.status === "pending" && <Clock className="h-3 w-3 text-dev-amber" />}
          {message.status === "sent" && isOwn && !readByOthers && <Check className="h-3 w-3" />}
          {(readByOthers || readByMe) && isOwn && <CheckCheck className="h-3 w-3 text-primary" />}
          <span suppressHydrationWarning>
            {new Date(message.createdAt).toLocaleTimeString("vi-VN", {
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
            })}
          </span>
        </div>
      </div>
    </div>
  );
}

export const MessageBubble = React.memo(MessageBubbleComponent);
