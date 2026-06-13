import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import {
  AppLoggerModule,
  CorrelationMiddleware,
  HealthModule,
  MetricsModule,
  RabbitMqModule,
  RedisModule,
  ShutdownService,
} from '@pkg/common';
import { parseEnv, analyticsEnvSchema } from '@pkg/config';
import { AnalyticsModule } from './analytics/analytics.module';
import { ConsumerModule } from './consumer/consumer.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [
    AppLoggerModule,
    HealthModule,
    MetricsModule,
    RabbitMqModule,
    RedisModule,
    PrismaModule,
    ConsumerModule,
    AnalyticsModule,
  ],
  providers: [ShutdownService],
})
export class AppModule implements NestModule {
  constructor() {
    parseEnv(analyticsEnvSchema);
  }

  configure(consumer: MiddlewareConsumer) {
    consumer.apply(CorrelationMiddleware).forRoutes('*');
  }
}
