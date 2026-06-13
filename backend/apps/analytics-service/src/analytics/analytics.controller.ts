import { Controller, Get, Param } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';

@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analytics: AnalyticsService) {}

  @Get('rooms/:roomId')
  getRoomStats(@Param('roomId') roomId: string) {
    return this.analytics.getRoomStats(roomId);
  }
}
