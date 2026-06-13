import { Module } from '@nestjs/common';
import { collectDefaultMetrics } from 'prom-client';
import { MetricsController } from './metrics.controller';

collectDefaultMetrics({ prefix: 'chat_' });

@Module({
  controllers: [MetricsController],
})
export class MetricsModule {}
