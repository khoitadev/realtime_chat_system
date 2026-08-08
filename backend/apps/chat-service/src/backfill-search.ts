import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ChatService } from './chat/chat.service';

async function main() {
  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: ['log', 'error', 'warn'],
  });
  try {
    const chat = app.get(ChatService);
    const result = await chat.backfillSearchIndex();
    console.log(`Backfill complete: indexed=${result.indexed}`);
  } finally {
    await app.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
