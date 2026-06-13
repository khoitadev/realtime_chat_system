export interface MessageCreatedEvent {
  messageId: string;
  roomId: string;
  senderId: string;
  content: string;
  createdAt: string;
}

export interface MessageReadEvent {
  messageId: string;
  roomId: string;
  userId: string;
  readAt: string;
}

export interface NotificationPushEvent {
  userId: string;
  type: string;
  payload: Record<string, unknown>;
}

export interface RoomRenamedEvent {
  roomId: string;
  name: string;
  ownerId: string;
  updatedAt: string;
}
