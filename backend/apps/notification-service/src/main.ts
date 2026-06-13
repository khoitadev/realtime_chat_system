import { NestFactory } from '@nestjs/core';
import { Logger } from 'nestjs-pino';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });
  app.useLogger(app.get(Logger));
  app.enableShutdownHooks();

  const port = process.env.NOTIFICATION_SERVICE_PORT ?? 3003;
  await app.listen(port);
  console.log(`notification-service listening on ${port}`);
}

bootstrap();
