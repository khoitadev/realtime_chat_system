export const CHAT_EXCHANGE = 'chat.exchange';

export const RoutingKeys = {
  MESSAGE_CREATED: 'message.created',
  MESSAGE_READ: 'message.read',
  NOTIFICATION_PUSH: 'notification.push',
} as const;

export const Queues = {
  NOTIFICATION: 'chat.notification.queue',
  ANALYTICS: 'chat.analytics.queue',
  SEARCH: 'chat.search.queue',
  NOTIFICATION_DLQ: 'chat.notification.dlq',
  ANALYTICS_DLQ: 'chat.analytics.dlq',
  SEARCH_DLQ: 'chat.search.dlq',
} as const;

/** Elasticsearch index for chat messages (async indexer). */
export const MESSAGES_INDEX = 'messages';

export type RoutingKey = (typeof RoutingKeys)[keyof typeof RoutingKeys];
