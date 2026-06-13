import type { InfiniteData } from "@tanstack/react-query";
import type { Message, MessagesPage } from "@/types/chat";

export const messagesQueryKey = (roomId: string) => ["messages", roomId] as const;

export function upsertMessageInCache(
  data: InfiniteData<MessagesPage> | undefined,
  message: Message,
): InfiniteData<MessagesPage> {
  if (!data) {
    return {
      pages: [{ items: [message], nextCursor: null }],
      pageParams: [undefined],
    };
  }

  const pages = data.pages.map((page, index) => {
    if (index !== data.pages.length - 1) return page;
    if (page.items.some((m) => m.id === message.id)) return page;
    return { ...page, items: [...page.items, message] };
  });

  return { ...data, pages };
}

export function replaceOptimisticMessage(
  data: InfiniteData<MessagesPage> | undefined,
  clientId: string,
  message: Message,
): InfiniteData<MessagesPage> | undefined {
  if (!data) return data;

  const pages = data.pages.map((page, index) => {
    if (index !== data.pages.length - 1) return page;
    const items = page.items.map((m) => (m.clientId === clientId ? { ...message, status: "sent" as const } : m));
    if (!items.some((m) => m.id === message.id) && !items.some((m) => m.clientId === clientId)) {
      items.push({ ...message, status: "sent" });
    }
    return { ...page, items };
  });

  return { ...data, pages };
}

export function appendOptimisticMessage(
  data: InfiniteData<MessagesPage> | undefined,
  message: Message,
): InfiniteData<MessagesPage> | undefined {
  if (!data) {
    return {
      pages: [{ items: [message], nextCursor: null }],
      pageParams: [undefined],
    };
  }

  const pages = [...data.pages];
  const last = pages.at(-1);
  if (!last) return { ...data, pages };
  return {
    ...data,
    pages: pages.toSpliced(-1, 1, { ...last, items: [...last.items, message] }),
  };
}

export function removeOptimisticMessage(
  data: InfiniteData<MessagesPage> | undefined,
  clientId: string,
): InfiniteData<MessagesPage> | undefined {
  if (!data) return data;
  const pages = data.pages.map((page) => ({
    ...page,
    items: page.items.filter((m) => m.clientId !== clientId),
  }));
  return { ...data, pages };
}
