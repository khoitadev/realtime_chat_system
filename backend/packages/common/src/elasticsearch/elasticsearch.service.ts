import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
  ServiceUnavailableException,
} from '@nestjs/common';
import { Client } from '@elastic/elasticsearch';
import { MESSAGES_INDEX, type MessageCreatedEvent } from '@pkg/contracts';

export type MessageSearchHit = {
  messageId: string;
  roomId: string;
  senderId: string;
  content: string;
  createdAt: string;
  highlight?: string;
};

@Injectable()
export class ElasticsearchService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(ElasticsearchService.name);
  private client: Client | null = null;

  async onModuleInit() {
    const node = process.env.ELASTICSEARCH_NODE?.trim();
    if (!node) {
      this.logger.warn('ELASTICSEARCH_NODE not set — search/index disabled');
      return;
    }

    const apiKey = process.env.ELASTICSEARCH_API_KEY?.trim();
    const username = process.env.ELASTICSEARCH_USERNAME?.trim();
    const password = process.env.ELASTICSEARCH_PASSWORD?.trim();

    this.client = new Client({
      node,
      ...(apiKey
        ? { auth: { apiKey } }
        : username && password
          ? { auth: { username, password } }
          : {}),
    });

    try {
      await this.client.ping();
      this.logger.log(`Elasticsearch connected (${node})`);
    } catch (err) {
      this.logger.warn(
        `Elasticsearch ping failed at ${node} — client kept; calls may fail until ES is up`,
      );
      this.logger.warn(String(err));
    }
  }

  async onModuleDestroy() {
    await this.client?.close();
    this.client = null;
  }

  isEnabled(): boolean {
    return this.client !== null;
  }

  getClient(): Client {
    if (!this.client) {
      throw new ServiceUnavailableException('Elasticsearch is not configured');
    }
    return this.client;
  }

  async ensureMessagesIndex(): Promise<void> {
    const client = this.getClient();
    const exists = await client.indices.exists({ index: MESSAGES_INDEX });
    if (exists) {
      const mapping = await client.indices.getMapping({ index: MESSAGES_INDEX });
      const contentMapping = (
        mapping as Record<
          string,
          { mappings?: { properties?: { content?: { fields?: { ngram?: unknown } } } } }
        >
      )[MESSAGES_INDEX]?.mappings?.properties?.content;
      if (contentMapping?.fields?.ngram) return;

      this.logger.warn(
        `Index ${MESSAGES_INDEX} thiếu field content.ngram — xóa và tạo lại (cần backfill)`,
      );
      await client.indices.delete({ index: MESSAGES_INDEX });
    }

    await client.indices.create({
      index: MESSAGES_INDEX,
      settings: {
        // Serverless: không được set shards/replicas/max_ngram_diff.
        // Default max_ngram_diff=1 → chỉ min_gram..max_gram cách nhau ≤ 1.
        analysis: {
          tokenizer: {
            message_ngram_tokenizer: {
              type: 'ngram',
              min_gram: 1,
              max_gram: 2,
              token_chars: ['letter', 'digit', 'punctuation', 'symbol'],
            },
          },
          analyzer: {
            message_analyzer: {
              type: 'custom',
              tokenizer: 'standard',
              filter: ['lowercase', 'asciifolding'],
            },
            message_ngram_analyzer: {
              type: 'custom',
              tokenizer: 'message_ngram_tokenizer',
              filter: ['lowercase', 'asciifolding'],
            },
          },
        },
      },
      mappings: {
        properties: {
          messageId: { type: 'keyword' },
          roomId: { type: 'keyword' },
          senderId: { type: 'keyword' },
          content: {
            type: 'text',
            analyzer: 'message_analyzer',
            fields: {
              keyword: { type: 'keyword', ignore_above: 256 },
              ngram: {
                type: 'text',
                analyzer: 'message_ngram_analyzer',
                search_analyzer: 'message_ngram_analyzer',
              },
            },
          },
          createdAt: { type: 'date' },
        },
      },
    });
    this.logger.log(`Created index ${MESSAGES_INDEX} (word + ngram 1-2 + wildcard search)`);
  }

  async indexMessage(event: MessageCreatedEvent): Promise<void> {
    const client = this.getClient();
    await client.index({
      index: MESSAGES_INDEX,
      id: event.messageId,
      document: {
        messageId: event.messageId,
        roomId: event.roomId,
        senderId: event.senderId,
        content: event.content,
        createdAt: event.createdAt,
      },
      refresh: false,
    });
  }

  async bulkIndexMessages(events: MessageCreatedEvent[]): Promise<number> {
    if (events.length === 0) return 0;
    const client = this.getClient();
    const operations = events.flatMap((event) => [
      { index: { _index: MESSAGES_INDEX, _id: event.messageId } },
      {
        messageId: event.messageId,
        roomId: event.roomId,
        senderId: event.senderId,
        content: event.content,
        createdAt: event.createdAt,
      },
    ]);
    const result = await client.bulk({ refresh: false, operations });
    if (result.errors) {
      const failed = result.items.filter((item) => item.index?.error).length;
      this.logger.warn(`Bulk index had ${failed} errors`);
    }
    return events.length;
  }

  async searchMessages(params: {
    query: string;
    roomIds: string[];
    limit?: number;
  }): Promise<{ items: MessageSearchHit[]; total: number }> {
    const client = this.getClient();
    const roomIds = params.roomIds;
    if (roomIds.length === 0) {
      return { items: [], total: 0 };
    }

    const limit = Math.min(Math.max(params.limit ?? 20, 1), 50);
    const q = params.query.trim();
    const wildcardValue = `*${escapeWildcard(q)}*`;

    const response = await client.search({
      index: MESSAGES_INDEX,
      size: limit,
      query: {
        bool: {
          should: [
            {
              match: {
                content: {
                  query: q,
                  operator: 'and',
                  boost: 3,
                },
              },
            },
            {
              match_phrase_prefix: {
                content: {
                  query: q,
                  boost: 2,
                },
              },
            },
            // Short char grams (Serverless-safe ngram 1–2)
            {
              match: {
                'content.ngram': {
                  query: q,
                  operator: 'and',
                  boost: 1,
                },
              },
            },
            // Longer substring (vd. "ell" trong "hello") — wildcard trên keyword
            {
              wildcard: {
                'content.keyword': {
                  value: wildcardValue,
                  case_insensitive: true,
                  boost: 1.5,
                },
              },
            },
          ],
          minimum_should_match: 1,
          filter: [{ terms: { roomId: roomIds } }],
        },
      },
      sort: [{ _score: { order: 'desc' } }, { createdAt: { order: 'desc' } }],
      highlight: {
        fields: {
          content: {
            fragment_size: 150,
            number_of_fragments: 1,
          },
          'content.ngram': {
            fragment_size: 150,
            number_of_fragments: 1,
          },
        },
      },
    });

    const hits = response.hits.hits;
    const total =
      typeof response.hits.total === 'number'
        ? response.hits.total
        : (response.hits.total?.value ?? 0);

    const items: MessageSearchHit[] = hits.map((hit) => {
      const source = hit._source as {
        messageId: string;
        roomId: string;
        senderId: string;
        content: string;
        createdAt: string;
      };
      const highlight =
        hit.highlight?.content?.at(0) ?? hit.highlight?.['content.ngram']?.at(0);
      return {
        messageId: source.messageId,
        roomId: source.roomId,
        senderId: source.senderId,
        content: source.content,
        createdAt: source.createdAt,
        ...(highlight ? { highlight } : {}),
      };
    });

    return { items, total };
  }
}

/** Escape Lucene wildcard meta chars in user input. */
function escapeWildcard(raw: string): string {
  return raw.replaceAll(/[\\*?]/g, (ch) => `\\${ch}`);
}
