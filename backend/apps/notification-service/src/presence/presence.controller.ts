import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { RedisService } from '@pkg/common';

@Controller('presence')
export class PresenceController {
  constructor(private readonly redis: RedisService) {}

  @Post('online')
  async setOnline(@Body() body: { userId: string }) {
    await this.redis.setOnline(body.userId);
    return { userId: body.userId, online: true };
  }

  @Post('offline')
  async setOffline(@Body() body: { userId: string }) {
    await this.redis.removeOnline(body.userId);
    return { userId: body.userId, online: false };
  }

  @Get(':userId')
  async getStatus(@Param('userId') userId: string) {
    const online = await this.redis.isOnline(userId);
    return { userId, online };
  }
}
