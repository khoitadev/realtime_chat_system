import { Controller, Get, Param } from '@nestjs/common';
import { RedisService } from '@pkg/common';

@Controller('api/presence')
export class PresenceController {
  constructor(private readonly redis: RedisService) {}

  @Get(':userId')
  async isOnline(@Param('userId') userId: string) {
    const online = await this.redis.isOnline(userId);
    return { userId, online };
  }
}
