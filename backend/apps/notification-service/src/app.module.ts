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
import { parseEnv, notificationEnvSchema } from '@pkg/config';
import { ConsumerModule } from './consumer/consumer.module';
import { PresenceModule } from './presence/presence.module';

@Module({
  imports: [
    AppLoggerModule,
    HealthModule,
    MetricsModule,
    RabbitMqModule,
    RedisModule,
    ConsumerModule,
    PresenceModule,
  ],
  providers: [ShutdownService],
})
export class AppModule implements NestModule {
  constructor() {
    parseEnv(notificationEnvSchema);
  }

  configure(consumer: MiddlewareConsumer) {
    consumer.apply(CorrelationMiddleware).forRoutes('*');
  }
}
