export const CHAT_EXCHANGE = 'chat.exchange';

export const RoutingKeys = {
  MESSAGE_CREATED: 'message.created',
  MESSAGE_READ: 'message.read',
  NOTIFICATION_PUSH: 'notification.push',
} as const;

export const Queues = {
  NOTIFICATION: 'chat.notification.queue',
  ANALYTICS: 'chat.analytics.queue',
  NOTIFICATION_DLQ: 'chat.notification.dlq',
  ANALYTICS_DLQ: 'chat.analytics.dlq',
} as const;

export type RoutingKey = (typeof RoutingKeys)[keyof typeof RoutingKeys];
