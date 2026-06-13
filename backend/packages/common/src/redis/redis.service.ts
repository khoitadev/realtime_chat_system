import { Injectable, Logger, OnModuleDestroy } from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class RedisService implements OnModuleDestroy {
  private readonly logger = new Logger(RedisService.name);
  private client: Redis | null = null;

  getClient(): Redis {
    if (!this.client) {
      const url = process.env.REDIS_URL ?? 'redis://localhost:6379';
      this.client = new Redis(url);
      this.client.on('connect', () => this.logger.log('Redis connected'));
      this.client.on('error', (err) => this.logger.error('Redis error', err));
    }
    return this.client;
  }

  async setOnline(userId: string, ttlSeconds = 60): Promise<void> {
    await this.getClient().set(`online:user:${userId}`, 'true', 'EX', ttlSeconds);
  }

  async setSocketMapping(userId: string, socketId: string): Promise<void> {
    await this.getClient().set(`socket:user:${userId}`, socketId);
  }

  async removeSocketMapping(userId: string): Promise<void> {
    await this.getClient().del(`socket:user:${userId}`);
  }

  async removeOnline(userId: string): Promise<void> {
    await this.getClient().del(`online:user:${userId}`);
  }

  async isOnline(userId: string): Promise<boolean> {
    const val = await this.getClient().get(`online:user:${userId}`);
    return val === 'true';
  }

  async cacheRoomMessage(roomId: string, payload: string, maxLen = 50): Promise<void> {
    const key = `room:messages:${roomId}`;
    const client = this.getClient();
    await client.lpush(key, payload);
    await client.ltrim(key, 0, maxLen - 1);
  }

  async getRecentRoomMessages(roomId: string, count = 20): Promise<string[]> {
    return this.getClient().lrange(`room:messages:${roomId}`, 0, count - 1);
  }

  async invalidateRoomCache(roomId: string): Promise<void> {
    await this.getClient().del(`room:messages:${roomId}`);
  }

  async checkRateLimit(userId: string, limit = 30, windowSec = 60): Promise<boolean> {
    const key = `rate_limit:user:${userId}`;
    const client = this.getClient();
    const count = await client.incr(key);
    if (count === 1) await client.expire(key, windowSec);
    return count <= limit;
  }

  async setIdempotency(key: string, ttlSec = 86400): Promise<boolean> {
    const result = await this.getClient().set(`idempotency:${key}`, '1', 'EX', ttlSec, 'NX');
    return result === 'OK';
  }

  async onModuleDestroy(): Promise<void> {
    await this.client?.quit();
  }
}
