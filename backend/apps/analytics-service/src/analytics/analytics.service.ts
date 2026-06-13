import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AnalyticsService {
  constructor(private readonly prisma: PrismaService) {}

  async getRoomStats(roomId: string) {
    const [totalMessages, daily] = await Promise.all([
      this.prisma.messageStat.count({ where: { roomId } }),
      this.prisma.roomDailyStat.findMany({
        where: { roomId },
        orderBy: { date: 'desc' },
        take: 30,
      }),
    ]);
    return { roomId, totalMessages, daily };
  }
}
