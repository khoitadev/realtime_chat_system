export declare const CHAT_EXCHANGE = "chat.exchange";
export declare const RoutingKeys: {
    readonly MESSAGE_CREATED: "message.created";
    readonly MESSAGE_READ: "message.read";
    readonly NOTIFICATION_PUSH: "notification.push";
};
export declare const Queues: {
    readonly NOTIFICATION: "chat.notification.queue";
    readonly ANALYTICS: "chat.analytics.queue";
    readonly NOTIFICATION_DLQ: "chat.notification.dlq";
    readonly ANALYTICS_DLQ: "chat.analytics.dlq";
};
export type RoutingKey = (typeof RoutingKeys)[keyof typeof RoutingKeys];
