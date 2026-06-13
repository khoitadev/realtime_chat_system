import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import type { MessageCreatedEvent, NotificationPushEvent } from '@pkg/contracts';
import { Queues } from '@pkg/contracts';
import { RabbitMqService, RedisService } from '@pkg/common';
import axios from 'axios';

@Injectable()
export class NotificationConsumer implements OnModuleInit {
  private readonly logger = new Logger(NotificationConsumer.name);

  constructor(
    private readonly rabbit: RabbitMqService,
    private readonly redis: RedisService,
  ) {}

  async onModuleInit() {
    await this.rabbit.connect();
    await this.rabbit.consume(Queues.NOTIFICATION, async (content) => {
      const payload = content as MessageCreatedEvent | NotificationPushEvent;
      if ('messageId' in payload) {
        await this.handleMessageCreated(payload);
      } else if ('userId' in payload && 'type' in payload) {
        await this.handlePush(payload);
      }
    });
  }

  private async handleMessageCreated(event: MessageCreatedEvent) {
    const idempotencyKey = `msg-created:${event.messageId}`;
    const isNew = await this.redis.setIdempotency(idempotencyKey);
    if (!isNew) {
      this.logger.warn(`Duplicate event skipped: ${idempotencyKey}`);
      return;
    }

    const room = `room:${event.roomId}`;
    const emitPayload = {
      room,
      event: 'message.new',
      data: {
        id: event.messageId,
        roomId: event.roomId,
        senderId: event.senderId,
        content: event.content,
        createdAt: event.createdAt,
      },
    };

    await this.redis.getClient().publish('gateway:emit', JSON.stringify(emitPayload));

    try {
      const gatewayUrl = process.env.GATEWAY_INTERNAL_URL ?? 'http://localhost:3000';
      await axios.post(`${gatewayUrl}/internal/emit`, emitPayload, { timeout: 5000 });
    } catch (err) {
      this.logger.warn('Gateway internal emit failed, Redis pub/sub used', err);
    }

    this.logger.log(`Notification pushed for message ${event.messageId}`);
  }

  private async handlePush(event: NotificationPushEvent) {
    const socketId = await this.redis.getClient().get(`socket:user:${event.userId}`);
    if (!socketId) return;

    await this.redis.getClient().publish(
      'gateway:emit',
      JSON.stringify({
        room: socketId,
        event: 'notification',
        data: event.payload,
      }),
    );
  }
}
