import { z } from 'zod';

const baseSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  LOG_LEVEL: z.string().default('info'),
  JWT_SECRET: z.string().min(16),
  JWT_ACCESS_TTL: z.string().default('15m'),
  JWT_REFRESH_TTL: z.string().default('7d'),
  REDIS_URL: z.string().min(1),
  RABBITMQ_URL: z.string(),
});

export const authEnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  LOG_LEVEL: z.string().default('info'),
  JWT_SECRET: z.string().min(16),
  JWT_ACCESS_TTL: z.string().default('15m'),
  JWT_REFRESH_TTL: z.string().default('7d'),
  AUTH_DATABASE_URL: z.string(),
  AUTH_SERVICE_PORT: z.coerce.number().default(3001),
});

const elasticsearchEnv = {
  ELASTICSEARCH_NODE: z.string().optional(),
  ELASTICSEARCH_API_KEY: z.string().optional(),
  ELASTICSEARCH_USERNAME: z.string().optional(),
  ELASTICSEARCH_PASSWORD: z.string().optional(),
};

export const chatEnvSchema = baseSchema.extend({
  CHAT_DATABASE_URL: z.string(),
  CHAT_SERVICE_PORT: z.coerce.number().default(3002),
  ...elasticsearchEnv,
});

export const gatewayEnvSchema = baseSchema.extend({
  GATEWAY_PORT: z.coerce.number().default(3000),
  AUTH_SERVICE_URL: z.string().url(),
  CHAT_SERVICE_URL: z.string().url(),
  NOTIFICATION_SERVICE_URL: z.string().url(),
});

export const notificationEnvSchema = baseSchema.extend({
  NOTIFICATION_SERVICE_PORT: z.coerce.number().default(3003),
});

export const analyticsEnvSchema = baseSchema.extend({
  ANALYTICS_DATABASE_URL: z.string(),
  ANALYTICS_SERVICE_PORT: z.coerce.number().default(3004),
});

export const searchEnvSchema = baseSchema.extend({
  SEARCH_SERVICE_PORT: z.coerce.number().default(3006),
  ELASTICSEARCH_NODE: z.string().min(1),
  ELASTICSEARCH_API_KEY: z.string().optional(),
  ELASTICSEARCH_USERNAME: z.string().optional(),
  ELASTICSEARCH_PASSWORD: z.string().optional(),
});

export type AuthEnv = z.infer<typeof authEnvSchema>;
export type ChatEnv = z.infer<typeof chatEnvSchema>;
export type GatewayEnv = z.infer<typeof gatewayEnvSchema>;
export type SearchEnv = z.infer<typeof searchEnvSchema>;

export function parseEnv<T extends z.ZodTypeAny>(schema: T): z.infer<T> {
  const result = schema.safeParse(process.env);
  if (!result.success) {
    console.error('Invalid environment variables:', result.error.flatten().fieldErrors);
    throw new Error('Environment validation failed');
  }
  return result.data;
}
