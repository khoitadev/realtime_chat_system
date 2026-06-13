import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import type { MessageCreatedEvent, MessageReadEvent } from '@pkg/contracts';
import { Queues } from '@pkg/contracts';
import { RabbitMqService, RedisService } from '@pkg/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AnalyticsConsumer implements OnModuleInit {
  private readonly logger = new Logger(AnalyticsConsumer.name);

  constructor(
    private readonly rabbit: RabbitMqService,
    private readonly redis: RedisService,
    private readonly prisma: PrismaService,
  ) {}

  async onModuleInit() {
    await this.rabbit.connect();
    await this.rabbit.consume(Queues.ANALYTICS, async (content, _msg, _ch) => {
      if (typeof content !== 'object' || content === null) return;

      if ('messageId' in content && 'content' in content) {
        await this.handleMessageCreated(content as MessageCreatedEvent);
      } else if ('readAt' in content) {
        await this.handleMessageRead(content as MessageReadEvent);
      }
    });
  }

  private async handleMessageCreated(event: MessageCreatedEvent) {
    const idempotencyKey = `analytics:msg:${event.messageId}`;
    const isNew = await this.redis.setIdempotency(idempotencyKey);
    if (!isNew) return;

    const date = new Date(event.createdAt);
    date.setUTCHours(0, 0, 0, 0);

    await this.prisma.$transaction([
      this.prisma.messageStat.create({
        data: {
          roomId: event.roomId,
          messageId: event.messageId,
          senderId: event.senderId,
          createdAt: new Date(event.createdAt),
        },
      }),
      this.prisma.roomDailyStat.upsert({
        where: { roomId_date: { roomId: event.roomId, date } },
        create: { roomId: event.roomId, date, messageCount: 1 },
        update: { messageCount: { increment: 1 } },
      }),
    ]);

    this.logger.log(`Analytics recorded message ${event.messageId}`);
  }

  private async handleMessageRead(event: MessageReadEvent) {
    const idempotencyKey = `analytics:read:${event.messageId}:${event.userId}`;
    const isNew = await this.redis.setIdempotency(idempotencyKey);
    if (!isNew) return;

    await this.prisma.readStat.upsert({
      where: {
        messageId_userId: { messageId: event.messageId, userId: event.userId },
      },
      create: {
        messageId: event.messageId,
        userId: event.userId,
        readAt: new Date(event.readAt),
      },
      update: { readAt: new Date(event.readAt) },
    });
  }
}
