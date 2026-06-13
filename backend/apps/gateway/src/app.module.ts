import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import {
  AppLoggerModule,
  CorrelationMiddleware,
  HealthModule,
  MetricsModule,
  RedisModule,
  ShutdownService,
} from '@pkg/common';
import { parseEnv, gatewayEnvSchema } from '@pkg/config';
import { AuthProxyModule } from './auth-proxy/auth-proxy.module';
import { ChatGatewayModule } from './chat-gateway/chat-gateway.module';
import { InternalModule } from './internal/internal.module';
import { PresenceModule } from './presence/presence.module';

@Module({
  imports: [
    AppLoggerModule,
    HealthModule,
    MetricsModule,
    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET,
    }),
    RedisModule,
    AuthProxyModule,
    ChatGatewayModule,
    PresenceModule,
    InternalModule,
  ],
  providers: [ShutdownService],
})
export class AppModule implements NestModule {
  constructor() {
    parseEnv(gatewayEnvSchema);
  }

  configure(consumer: MiddlewareConsumer) {
    consumer.apply(CorrelationMiddleware).forRoutes('*');
  }
}
