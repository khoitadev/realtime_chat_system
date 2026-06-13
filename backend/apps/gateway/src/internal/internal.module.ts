import { Module } from '@nestjs/common';
import { ChatGatewayModule } from '../chat-gateway/chat-gateway.module';
import { InternalController } from './internal.controller';

@Module({
  imports: [ChatGatewayModule],
  controllers: [InternalController],
})
export class InternalModule {}
