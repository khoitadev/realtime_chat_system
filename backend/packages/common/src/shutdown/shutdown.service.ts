import { Injectable, Logger, OnModuleDestroy } from '@nestjs/common';

@Injectable()
export class ShutdownService implements OnModuleDestroy {
  private readonly logger = new Logger(ShutdownService.name);
  private readonly handlers: Array<() => Promise<void>> = [];

  register(handler: () => Promise<void>): void {
    this.handlers.push(handler);
  }

  async onModuleDestroy(): Promise<void> {
    this.logger.log('Graceful shutdown: running cleanup handlers');
    for (const handler of this.handlers.toReversed()) {
      try {
        await handler();
      } catch (err) {
        this.logger.error('Shutdown handler failed', err);
      }
    }
  }
}
