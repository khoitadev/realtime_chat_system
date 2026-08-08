import {
  ForbiddenException,
  Injectable,
  NotFoundException,
  OnModuleInit,
  ServiceUnavailableException,
} from '@nestjs/common';
import type { MessageCreatedEvent, MessageReadEvent } from '@pkg/contracts';
import { RoutingKeys } from '@pkg/contracts';
import { ElasticsearchService, RabbitMqService, RedisService } from '@pkg/common';
import { Prisma } from '../../generated/prisma';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRoomDto } from './dto/create-room.dto';
import { SendMessageDto } from './dto/send-message.dto';

@Injectable()
export class ChatService implements OnModuleInit {
  constructor(
    private readonly prisma: PrismaService,
    private readonly rabbit: RabbitMqService,
    private readonly redis: RedisService,
    private readonly elasticsearch: ElasticsearchService,
  ) {}

  async onModuleInit() {
    await this.rabbit.connect();
  }

  async createRoom(userId: string, dto: CreateRoomDto) {
    return this.prisma.$transaction(async (tx: Prisma.TransactionClient) => {
      const room = await tx.room.create({
        data: { name: dto.name, ownerId: userId },
      });
      await tx.roomMember.create({
        data: { roomId: room.id, userId },
      });
      return room;
    });
  }

  async listJoinedRooms(userId: string) {
    const memberships = await this.prisma.roomMember.findMany({
      where: { userId },
      orderBy: { joinedAt: 'desc' },
      include: {
        room: {
          select: {
            id: true,
            name: true,
            ownerId: true,
            createdAt: true,
            updatedAt: true,
          },
        },
      },
    });

    return memberships.map((m) => ({
      id: m.room.id,
      name: m.room.name,
      ownerId: m.room.ownerId,
      createdAt: m.room.createdAt,
      updatedAt: m.room.updatedAt,
      joinedAt: m.joinedAt,
    }));
  }

  async getRoom(roomId: string, userId: string) {
    await this.assertMember(roomId, userId);
    const room = await this.prisma.room.findUnique({ where: { id: roomId } });
    if (!room) throw new NotFoundException('Room not found');
    return room;
  }

  async updateRoom(roomId: string, userId: string, name: string) {
    await this.assertMember(roomId, userId);
    const room = await this.prisma.room.findUnique({ where: { id: roomId } });
    if (!room) throw new NotFoundException('Room not found');
    if (!room.ownerId || room.ownerId !== userId) {
      throw new ForbiddenException('Only the room owner can rename this room');
    }

    const updated = await this.prisma.room.update({
      where: { id: roomId },
      data: { name: name.trim() },
    });

    await this.emitRoomRenamed(updated.id, updated.name, updated.ownerId!);

    return updated;
  }

  async joinRoom(roomId: string, userId: string) {
    const room = await this.prisma.room.findUnique({ where: { id: roomId } });
    if (!room) throw new NotFoundException('Room not found');

    return this.prisma.roomMember.upsert({
      where: { roomId_userId: { roomId, userId } },
      create: { roomId, userId },
      update: {},
    });
  }

  async isMember(roomId: string, userId: string): Promise<boolean> {
    const member = await this.prisma.roomMember.findUnique({
      where: { roomId_userId: { roomId, userId } },
    });
    return !!member;
  }

  async getMessages(
    roomId: string,
    userId: string,
    cursor?: string,
    limit = 20,
  ) {
    await this.assertMember(roomId, userId);

    const messages = await this.prisma.message.findMany({
      where: {
        roomId,
        ...(cursor
          ? {
              OR: [
                { createdAt: { lt: new Date(cursor) } },
                {
                  createdAt: new Date(cursor),
                  id: { lt: cursor.split('|')[1] ?? '' },
                },
              ],
            }
          : {}),
      },
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      take: limit + 1,
      include: { reads: true },
    });

    const hasMore = messages.length > limit;
    const items = hasMore ? messages.slice(0, limit) : messages;
    const lastItem = items.at(-1);
    const nextCursor =
      hasMore && lastItem
        ? `${lastItem.createdAt.toISOString()}|${lastItem.id}`
        : null;

    const reversedItems = items.toReversed();
    return { items: reversedItems, nextCursor };
  }

  async searchRoomMessages(
    roomId: string,
    userId: string,
    query: string,
    limit = 20,
  ) {
    await this.assertMember(roomId, userId);
    if (!this.elasticsearch.isEnabled()) {
      throw new ServiceUnavailableException('Elasticsearch is not configured');
    }
    return this.elasticsearch.searchMessages({
      query,
      roomIds: [roomId],
      limit,
    });
  }

  async searchJoinedMessages(userId: string, query: string, limit = 20) {
    if (!this.elasticsearch.isEnabled()) {
      throw new ServiceUnavailableException('Elasticsearch is not configured');
    }
    const memberships = await this.prisma.roomMember.findMany({
      where: { userId },
      select: { roomId: true },
    });
    const roomIds = memberships.map((m) => m.roomId);
    return this.elasticsearch.searchMessages({ query, roomIds, limit });
  }

  async backfillSearchIndex(batchSize = 200): Promise<{ indexed: number }> {
    if (!this.elasticsearch.isEnabled()) {
      throw new ServiceUnavailableException('Elasticsearch is not configured');
    }
    await this.elasticsearch.ensureMessagesIndex();

    let indexed = 0;
    let cursor: string | undefined;
    for (;;) {
      const messages = await this.prisma.message.findMany({
        take: batchSize,
        ...(cursor
          ? { skip: 1, cursor: { id: cursor } }
          : {}),
        orderBy: { id: 'asc' },
      });
      if (messages.length === 0) break;

      const events: MessageCreatedEvent[] = messages.map((message) => ({
        messageId: message.id,
        roomId: message.roomId,
        senderId: message.senderId,
        content: message.content,
        createdAt: message.createdAt.toISOString(),
      }));
      indexed += await this.elasticsearch.bulkIndexMessages(events);
      cursor = messages.at(-1)?.id;
      if (messages.length < batchSize) break;
    }

    return { indexed };
  }

  async sendMessage(roomId: string, userId: string, dto: SendMessageDto) {
    await this.assertMember(roomId, userId);

    const message = await this.prisma.$transaction(async (tx: Prisma.TransactionClient) => {
      const msg = await tx.message.create({
        data: { roomId, senderId: userId, content: dto.content },
      });
      await tx.room.update({
        where: { id: roomId },
        data: { updatedAt: new Date() },
      });
      return msg;
    });

    const event: MessageCreatedEvent = {
      messageId: message.id,
      roomId: message.roomId,
      senderId: message.senderId,
      content: message.content,
      createdAt: message.createdAt.toISOString(),
    };

    await this.rabbit.publish(RoutingKeys.MESSAGE_CREATED, event);
    await this.redis.cacheRoomMessage(roomId, JSON.stringify(event));

    return message;
  }

  async markRead(messageId: string, userId: string) {
    const message = await this.prisma.message.findUnique({
      where: { id: messageId },
    });
    if (!message) throw new NotFoundException('Message not found');
    await this.assertMember(message.roomId, userId);

    const read = await this.prisma.messageRead.upsert({
      where: { messageId_userId: { messageId, userId } },
      create: { messageId, userId },
      update: { readAt: new Date() },
    });

    const event: MessageReadEvent = {
      messageId,
      roomId: message.roomId,
      userId,
      readAt: read.readAt.toISOString(),
    };

    await this.rabbit.publish(RoutingKeys.MESSAGE_READ, event);
    return read;
  }

  async getRoomMembers(roomId: string) {
    return this.prisma.roomMember.findMany({
      where: { roomId },
      select: { userId: true },
    });
  }

  private async assertMember(roomId: string, userId: string) {
    const isMember = await this.isMember(roomId, userId);
    if (!isMember) throw new ForbiddenException('Not a room member');
  }

  private async emitRoomRenamed(roomId: string, name: string, ownerId: string) {
    await this.redis.getClient().publish(
      'gateway:emit',
      JSON.stringify({
        room: `room:${roomId}`,
        event: 'room.renamed',
        data: {
          roomId,
          name,
          ownerId,
          updatedAt: new Date().toISOString(),
        },
      }),
    );
  }
}
