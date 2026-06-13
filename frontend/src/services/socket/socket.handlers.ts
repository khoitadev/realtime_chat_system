"use client";

import type { Socket } from "socket.io-client";

const handlerMap = new WeakMap<Socket, Map<string, Set<(...args: unknown[]) => void>>>();

export function onSocketEvent<T extends unknown[]>(
  socket: Socket,
  event: string,
  handler: (...args: T) => void,
) {
  let events = handlerMap.get(socket);
  if (!events) {
    events = new Map();
    handlerMap.set(socket, events);
  }

  let handlers = events.get(event);
  if (!handlers) {
    handlers = new Set();
    events.set(event, handlers);
    socket.on(event, (...args: unknown[]) => {
      handlers?.forEach((h) => h(...args));
    });
  }

  handlers.add(handler as (...args: unknown[]) => void);

  return () => {
    handlers?.delete(handler as (...args: unknown[]) => void);
    if (handlers?.size === 0) {
      socket.off(event);
      events?.delete(event);
    }
  };
}

export function clearSocketHandlers(socket: Socket) {
  const events = handlerMap.get(socket);
  if (events) {
    for (const event of events.keys()) {
      socket.off(event);
    }
    handlerMap.delete(socket);
  }
}
