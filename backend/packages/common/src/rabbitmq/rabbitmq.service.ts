import { Injectable, Logger, OnModuleDestroy } from '@nestjs/common';
import * as amqp from 'amqplib';
import { CHAT_EXCHANGE, Queues, RoutingKeys } from '@pkg/contracts';

export type MessageHandler = (
  content: unknown,
  raw: amqp.ConsumeMessage,
  channel: amqp.Channel,
) => Promise<void>;

@Injectable()
export class RabbitMqService implements OnModuleDestroy {
  private readonly logger = new Logger(RabbitMqService.name);
  private connection: amqp.ChannelModel | null = null;
  private publishChannel: amqp.Channel | null = null;
  private consumeChannel: amqp.Channel | null = null;

  async connect(): Promise<void> {
    const url = process.env.RABBITMQ_URL;
    if (!url) throw new Error('RABBITMQ_URL is required');

    this.connection = await amqp.connect(url);
    this.publishChannel = await this.connection.createChannel();
    this.consumeChannel = await this.connection.createChannel();

    await this.publishChannel.assertExchange(CHAT_EXCHANGE, 'topic', { durable: true });
    await this.publishChannel.assertExchange('chat.dlx', 'topic', { durable: true });
    await this.setupTopology();
    this.logger.log('RabbitMQ connected');
  }

  private async setupTopology(): Promise<void> {
    const ch = this.publishChannel!;
    const queueOptions = {
      durable: true,
      arguments: {
        'x-dead-letter-exchange': 'chat.dlx',
      },
    };

    await ch.assertQueue(Queues.NOTIFICATION, queueOptions);
    await ch.assertQueue(Queues.ANALYTICS, queueOptions);
    await ch.assertQueue(Queues.SEARCH, queueOptions);
    await ch.assertQueue(Queues.NOTIFICATION_DLQ, { durable: true });
    await ch.assertQueue(Queues.ANALYTICS_DLQ, { durable: true });
    await ch.assertQueue(Queues.SEARCH_DLQ, { durable: true });

    await ch.bindQueue(Queues.NOTIFICATION, CHAT_EXCHANGE, RoutingKeys.MESSAGE_CREATED);
    await ch.bindQueue(Queues.ANALYTICS, CHAT_EXCHANGE, RoutingKeys.MESSAGE_CREATED);
    await ch.bindQueue(Queues.SEARCH, CHAT_EXCHANGE, RoutingKeys.MESSAGE_CREATED);
    await ch.bindQueue(Queues.ANALYTICS, CHAT_EXCHANGE, RoutingKeys.MESSAGE_READ);
    await ch.bindQueue(Queues.NOTIFICATION, CHAT_EXCHANGE, RoutingKeys.NOTIFICATION_PUSH);
    await ch.bindQueue(Queues.NOTIFICATION_DLQ, 'chat.dlx', 'notification.dlq');
    await ch.bindQueue(Queues.ANALYTICS_DLQ, 'chat.dlx', 'analytics.dlq');
    await ch.bindQueue(Queues.SEARCH_DLQ, 'chat.dlx', 'search.dlq');
  }

  async publish(routingKey: string, payload: unknown): Promise<boolean> {
    if (!this.publishChannel) await this.connect();
    const channel = this.publishChannel!;
    return channel.publish(
      CHAT_EXCHANGE,
      routingKey,
      Buffer.from(JSON.stringify(payload)),
      { persistent: true, contentType: 'application/json' },
    );
  }

  async consume(
    queue: string,
    handler: MessageHandler,
    options?: { prefetch?: number },
  ): Promise<void> {
    if (!this.consumeChannel) await this.connect();
    const channel = this.consumeChannel!;
    if (options?.prefetch) await channel.prefetch(options.prefetch);

    await channel.consume(queue, async (msg) => {
      if (!msg) return;
      try {
        const content = JSON.parse(msg.content.toString()) as unknown;
        await handler(content, msg, channel);
        channel.ack(msg);
      } catch (err) {
        this.logger.error(`Failed to process message from ${queue}`, err);
        const retryCount = (msg.properties.headers?.['x-retry-count'] as number) ?? 0;
        if (retryCount < 3) {
          channel.nack(msg, false, false);
          await this.republishWithRetry(queue, msg, retryCount + 1);
        } else {
          channel.nack(msg, false, false);
          await this.sendToDlq(queue, msg);
        }
      }
    });
    this.logger.log(`Consuming queue: ${queue}`);
  }

  private async republishWithRetry(
    queue: string,
    msg: amqp.ConsumeMessage,
    retryCount: number,
  ): Promise<void> {
    if (!this.publishChannel) return;
    const delayMs = Math.min(1000 * 2 ** retryCount, 30000);
    await new Promise((r) => setTimeout(r, delayMs));
    this.publishChannel.sendToQueue(queue, msg.content, {
      persistent: true,
      headers: { ...msg.properties.headers, 'x-retry-count': retryCount },
    });
  }

  private async sendToDlq(queue: string, msg: amqp.ConsumeMessage): Promise<void> {
    const dlq = `${queue}.dlq`;
    if (!this.publishChannel) return;
    await this.publishChannel.assertQueue(dlq, { durable: true });
    this.publishChannel.sendToQueue(dlq, msg.content, { persistent: true });
    this.logger.warn(`Message sent to DLQ: ${dlq}`);
  }

  getChannel(): amqp.Channel | null {
    return this.publishChannel;
  }

  async onModuleDestroy(): Promise<void> {
    await this.publishChannel?.close();
    await this.consumeChannel?.close();
    await this.connection?.close();
  }
}
