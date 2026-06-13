import { Body, Controller, Post } from '@nestjs/common';
import { ChatGateway } from '../chat-gateway/chat.gateway';

@Controller('internal')
export class InternalController {
  constructor(private readonly chatGateway: ChatGateway) {}

  @Post('emit')
  emit(@Body() body: { room: string; event: string; data: unknown }) {
    this.chatGateway.server.to(body.room).emit(body.event, body.data);
    return { success: true };
  }
}
