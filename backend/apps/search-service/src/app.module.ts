import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import {
  AppLoggerModule,
  CorrelationMiddleware,
  ElasticsearchModule,
  HealthModule,
  MetricsModule,
  RabbitMqModule,
  RedisModule,
  ShutdownService,
} from '@pkg/common';
import { parseEnv, searchEnvSchema } from '@pkg/config';
import { ConsumerModule } from './consumer/consumer.module';

@Module({
  imports: [
    AppLoggerModule,
    HealthModule,
    MetricsModule,
    RabbitMqModule,
    RedisModule,
    ElasticsearchModule,
    ConsumerModule,
  ],
  providers: [ShutdownService],
})
export class AppModule implements NestModule {
  constructor() {
    parseEnv(searchEnvSchema);
  }

  configure(consumer: MiddlewareConsumer) {
    consumer.apply(CorrelationMiddleware).forRoutes('*');
  }
}
