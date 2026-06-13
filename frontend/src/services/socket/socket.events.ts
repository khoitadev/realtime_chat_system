export const SOCKET_EVENTS = {
  CONNECTED: "connected",
  ROOM_JOINED: "room.joined",
  ROOM_RENAMED: "room.renamed",
  MESSAGE_NEW: "message.new",
  MESSAGE_SENT: "message.sent",
  MESSAGE_READ: "message.read",
  NOTIFICATION: "notification",
  PONG: "pong",
  PING: "ping",
  ROOM_JOIN: "room.join",
  MESSAGE_SEND: "message.send",
  MESSAGE_READ_EMIT: "message.read",
} as const;
