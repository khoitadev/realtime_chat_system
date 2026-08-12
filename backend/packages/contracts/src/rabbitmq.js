"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Queues = exports.RoutingKeys = exports.CHAT_EXCHANGE = void 0;
exports.CHAT_EXCHANGE = 'chat.exchange';
exports.RoutingKeys = {
    MESSAGE_CREATED: 'message.created',
    MESSAGE_READ: 'message.read',
    NOTIFICATION_PUSH: 'notification.push',
};
exports.Queues = {
    NOTIFICATION: 'chat.notification.queue',
    ANALYTICS: 'chat.analytics.queue',
    NOTIFICATION_DLQ: 'chat.notification.dlq',
    ANALYTICS_DLQ: 'chat.analytics.dlq',
};
//# sourceMappingURL=rabbitmq.js.map