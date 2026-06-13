import { Module } from '@nestjs/common';
import { ChatClientService } from './chat-client.service';
import { ChatGateway } from './chat.gateway';

@Module({
  providers: [ChatGateway, ChatClientService],
  exports: [ChatGateway],
})
export class ChatGatewayModule {}
