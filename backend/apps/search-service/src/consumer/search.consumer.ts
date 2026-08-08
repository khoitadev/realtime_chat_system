import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import type { MessageCreatedEvent } from '@pkg/contracts';
import { Queues } from '@pkg/contracts';
import {
  ElasticsearchService,
  RabbitMqService,
  RedisService,
} from '@pkg/common';

@Injectable()
export class SearchConsumer implements OnModuleInit {
  private readonly logger = new Logger(SearchConsumer.name);

  constructor(
    private readonly rabbit: RabbitMqService,
    private readonly redis: RedisService,
    private readonly elasticsearch: ElasticsearchService,
  ) {}

  async onModuleInit() {
    if (!this.elasticsearch.isEnabled()) {
      throw new Error('ELASTICSEARCH_NODE is required for search-service');
    }

    await this.elasticsearch.ensureMessagesIndex();
    await this.rabbit.connect();
    await this.rabbit.consume(Queues.SEARCH, async (content) => {
      if (typeof content !== 'object' || content === null) return;
      if (!('messageId' in content) || !('content' in content)) return;
      await this.handleMessageCreated(content as MessageCreatedEvent);
    });
  }

  private async handleMessageCreated(event: MessageCreatedEvent) {
    const idempotencyKey = `search:indexed:${event.messageId}`;
    const isNew = await this.redis.setIdempotency(idempotencyKey);
    if (!isNew) return;

    try {
      await this.elasticsearch.indexMessage(event);
      this.logger.log(`Indexed message ${event.messageId}`);
    } catch (err) {
      await this.redis.getClient().del(`idempotency:${idempotencyKey}`);
      throw err;
    }
  }
}
