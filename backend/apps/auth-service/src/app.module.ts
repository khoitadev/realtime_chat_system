import { MiddlewareConsumer, Module, NestModule, OnModuleInit } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import {
  AppLoggerModule,
  CorrelationMiddleware,
  HealthModule,
  JwtStrategy,
  MetricsModule,
  ShutdownService,
} from '@pkg/common';
import { parseEnv, authEnvSchema } from '@pkg/config';
import { AuthModule } from './auth/auth.module';
import { PrismaModule } from './prisma/prisma.module';
import { PrismaService } from './prisma/prisma.service';

@Module({
  imports: [
    AppLoggerModule,
    HealthModule,
    MetricsModule,
    PassportModule.register({ defaultStrategy: 'jwt' }),
    PrismaModule,
    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: process.env.JWT_ACCESS_TTL ?? '15m' },
    }),
    AuthModule,
  ],
  providers: [JwtStrategy, ShutdownService],
})
export class AppModule implements NestModule, OnModuleInit {
  constructor(
    private readonly shutdown: ShutdownService,
    private readonly prisma: PrismaService,
  ) {
    parseEnv(authEnvSchema);
  }

  onModuleInit() {
    this.shutdown.register(() => this.prisma.$disconnect());
  }

  configure(consumer: MiddlewareConsumer) {
    consumer.apply(CorrelationMiddleware).forRoutes('*');
  }
}
