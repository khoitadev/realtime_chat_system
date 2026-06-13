export interface Room {
  id: string;
  name: string;
  ownerId?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface MessageRead {
  id: string;
  messageId: string;
  userId: string;
  readAt: string;
}

export interface Message {
  id: string;
  roomId: string;
  senderId: string;
  content: string;
  createdAt: string;
  reads?: MessageRead[];
  clientId?: string;
  status?: "pending" | "sent" | "failed";
}

export interface MessagesPage {
  items: Message[];
  nextCursor: string | null;
}

export interface RoomMember {
  userId: string;
}

export interface StoredRoom {
  id: string;
  name: string;
  ownerId?: string | null;
  joinedAt: string;
  lastPreview?: string;
  unreadCount?: number;
}

export interface PresenceResponse {
  userId: string;
  online: boolean;
}
