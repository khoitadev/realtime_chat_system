import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import {
  AppLoggerModule,
  CorrelationMiddleware,
  ElasticsearchModule,
  HealthModule,
  JwtStrategy,
  MetricsModule,
  RabbitMqModule,
  RedisModule,
  ShutdownService,
} from '@pkg/common';
import { parseEnv, chatEnvSchema } from '@pkg/config';
import { ChatModule } from './chat/chat.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [
    AppLoggerModule,
    HealthModule,
    MetricsModule,
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.register({
      secret: process.env.JWT_SECRET,
    }),
    PrismaModule,
    RabbitMqModule,
    RedisModule,
    ElasticsearchModule,
    ChatModule,
  ],
  providers: [JwtStrategy, ShutdownService],
})
export class AppModule implements NestModule {
  constructor() {
    parseEnv(chatEnvSchema);
  }

  configure(consumer: MiddlewareConsumer) {
    consumer.apply(CorrelationMiddleware).forRoutes('*');
  }
}
