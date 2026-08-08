import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '@pkg/common';
import type { JwtPayload } from '@pkg/contracts';

type AuthRequest = { user: JwtPayload };
import { ChatService } from './chat.service';
import { CreateRoomDto } from './dto/create-room.dto';
import { parseSearchQuery } from './dto/search-messages.dto';
import { SendMessageDto } from './dto/send-message.dto';
import { UpdateRoomDto } from './dto/update-room.dto';

@Controller()
@UseGuards(JwtAuthGuard)
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post('rooms')
  createRoom(@Req() req: AuthRequest, @Body() dto: CreateRoomDto) {
    return this.chatService.createRoom(req.user.sub, dto);
  }

  @Get('rooms')
  listJoinedRooms(@Req() req: AuthRequest) {
    return this.chatService.listJoinedRooms(req.user.sub);
  }

  @Get('rooms/:roomId')
  getRoom(@Req() req: AuthRequest, @Param('roomId') roomId: string) {
    return this.chatService.getRoom(roomId, req.user.sub);
  }

  @Patch('rooms/:roomId')
  updateRoom(
    @Req() req: AuthRequest,
    @Param('roomId') roomId: string,
    @Body() dto: UpdateRoomDto,
  ) {
    return this.chatService.updateRoom(roomId, req.user.sub, dto.name);
  }

  @Post('rooms/:roomId/members')
  joinRoom(@Req() req: AuthRequest, @Param('roomId') roomId: string) {
    return this.chatService.joinRoom(roomId, req.user.sub);
  }

  @Get('rooms/:roomId/messages/search')
  searchRoomMessages(
    @Req() req: AuthRequest,
    @Param('roomId') roomId: string,
    @Query('q') q?: string,
    @Query('limit') limit?: string,
  ) {
    const parsed = parseSearchQuery(q, limit);
    return this.chatService.searchRoomMessages(
      roomId,
      req.user.sub,
      parsed.q,
      parsed.limit,
    );
  }

  @Get('rooms/:roomId/messages')
  getMessages(
    @Req() req: AuthRequest,
    @Param('roomId') roomId: string,
    @Query('cursor') cursor?: string,
    @Query('limit') limit?: string,
  ) {
    return this.chatService.getMessages(
      roomId,
      req.user.sub,
      cursor,
      limit ? Number.parseInt(limit, 10) : 20,
    );
  }

  @Get('messages/search')
  searchJoinedMessages(
    @Req() req: AuthRequest,
    @Query('q') q?: string,
    @Query('limit') limit?: string,
  ) {
    const parsed = parseSearchQuery(q, limit);
    return this.chatService.searchJoinedMessages(
      req.user.sub,
      parsed.q,
      parsed.limit,
    );
  }

  @Post('rooms/:roomId/messages')
  sendMessage(
    @Req() req: AuthRequest,
    @Param('roomId') roomId: string,
    @Body() dto: SendMessageDto,
  ) {
    return this.chatService.sendMessage(roomId, req.user.sub, dto);
  }

  @Post('messages/:messageId/read')
  markRead(
    @Req() req: AuthRequest,
    @Param('messageId') messageId: string,
  ) {
    return this.chatService.markRead(messageId, req.user.sub);
  }

  @Get('rooms/:roomId/members')
  getMembers(@Param('roomId') roomId: string) {
    return this.chatService.getRoomMembers(roomId);
  }

  @Get('rooms/:roomId/membership')
  async checkMembership(
    @Req() req: AuthRequest,
    @Param('roomId') roomId: string,
  ) {
    const isMember = await this.chatService.isMember(roomId, req.user.sub);
    return { isMember };
  }
}
