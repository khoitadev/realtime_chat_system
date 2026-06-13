import {
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  OnGatewayInit,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets'

import { Logger } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { isAxiosError } from 'axios'
import { Server, Socket } from 'socket.io'
import { createAdapter } from '@socket.io/redis-adapter'
import type { JwtPayload } from '@pkg/contracts'
import { RedisService } from '@pkg/common'
import { ChatClientService } from './chat-client.service'

interface AuthenticatedSocket extends Socket {
  user?: JwtPayload
  token?: string
}

@WebSocketGateway({
  cors: { origin: '*' },
  namespace: '/chat',
})
export class ChatGateway implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect {
  private readonly logger = new Logger(ChatGateway.name)

  @WebSocketServer()
  server!: Server

  constructor(
    private readonly jwt: JwtService,
    private readonly chatClient: ChatClientService,
    private readonly redis: RedisService,
  ) {}

  async afterInit(namespace: Server) {
    // NestJS truyền Namespace (/chat), không phải root Server — adapter() chỉ có trên Server gốc

    const io =
      'server' in namespace && typeof (namespace as { server?: Server }).server?.adapter === 'function'
        ? (namespace as { server: Server }).server
        : namespace

    const pubClient = this.redis.getClient().duplicate()

    const subClient = this.redis.getClient().duplicate()

    io.adapter(createAdapter(pubClient, subClient))

    this.logger.log('Socket.IO Redis adapter enabled')

    const sub = this.redis.getClient().duplicate()

    await sub.subscribe('gateway:emit')

    sub.on('message', (channel, message) => {
      if (channel !== 'gateway:emit') return

      try {
        const { room, event, data } = JSON.parse(message) as {
          room: string
          event: string
          data: unknown
        }

        this.server.to(room).emit(event, data)
      } catch (err) {
        this.logger.error('Failed to handle gateway:emit', err)
      }
    })
  }

  async handleConnection(client: AuthenticatedSocket) {
    try {
      const token = (client.handshake.auth?.token as string) || (client.handshake.query?.token as string)

      if (!token) {
        client.disconnect(true)
        return
      }

      const payload = await this.jwt.verifyAsync<JwtPayload>(token, {
        secret: process.env.JWT_SECRET,
      })

      client.user = payload
      client.token = token

      await this.redis.setOnline(payload.sub)

      await this.redis.setSocketMapping(payload.sub, client.id)

      client.emit('connected', { userId: payload.sub })

      this.logger.log(`Client connected: ${payload.sub}`)
    } catch (err) {
      this.logger.warn('Socket connection rejected', err);
      client.disconnect(true);
    }
  }

  async handleDisconnect(client: AuthenticatedSocket) {
    if (!client.user) return

    await this.redis.removeOnline(client.user.sub)

    await this.redis.removeSocketMapping(client.user.sub)

    this.logger.log(`Client disconnected: ${client.user.sub}`)
  }

  @SubscribeMessage('ping')
  handlePing(@ConnectedSocket() client: AuthenticatedSocket) {
    if (client.user) {
      void this.redis.setOnline(client.user.sub)
    }

    // Không dùng { event, data } — IoAdapter chỉ gọi ack() khi không có field `event`

    return { ts: Date.now() }
  }

  @SubscribeMessage('room.join')
  async handleRoomJoin(@ConnectedSocket() client: AuthenticatedSocket, @MessageBody() body: { roomId: string }) {
    if (!client.user || !client.token) return { error: 'Unauthorized' }

    if (!body?.roomId) return { error: 'roomId is required' }

    try {
      const allowed = await this.chatClient.checkMembership(client.token, body.roomId)

      if (!allowed.isMember) {
        await this.chatClient.joinRoom(client.token, body.roomId)
      }

      await client.join(`room:${body.roomId}`)

      client.emit('room.joined', { roomId: body.roomId })

      return { roomId: body.roomId }
    } catch (err) {
      const message = this.chatErrorMessage(err)

      this.logger.warn(`room.join failed: ${message}`)

      return { error: message }
    }
  }

  @SubscribeMessage('message.send')
  async handleMessageSend(
    @ConnectedSocket() client: AuthenticatedSocket,
    @MessageBody() body: { roomId: string; content: string },
  ) {
    if (!client.user || !client.token) return { error: 'Unauthorized' }

    if (!body?.roomId || !body?.content?.trim()) {
      return { error: 'roomId and content are required' }
    }

    const allowed = await this.redis.checkRateLimit(client.user.sub)

    if (!allowed) return { error: 'Rate limit exceeded' }

    try {
      const message = await this.chatClient.sendMessage(
        client.token,
        body.roomId,
        body.content.trim(),
      )

      this.server.to(`room:${body.roomId}`).emit('message.new', message)

      client.emit('message.sent', message)

      return message
    } catch (err) {
      const message = this.chatErrorMessage(err)

      this.logger.warn(`message.send failed: ${message}`)

      return { error: message }
    }
  }

  @SubscribeMessage('message.read')
  async handleMessageRead(
    @ConnectedSocket() client: AuthenticatedSocket,
    @MessageBody() body: { messageId: string },
  ) {
    if (!client.user || !client.token) return { error: 'Unauthorized' }

    if (!body?.messageId) return { error: 'messageId is required' }

    try {
      return await this.chatClient.markRead(client.token, body.messageId)
    } catch (err) {
      const message = this.chatErrorMessage(err)

      this.logger.warn(`message.read failed: ${message}`)

      return { error: message }
    }
  }

  private chatErrorMessage(err: unknown): string {
    if (isAxiosError(err)) {
      const data = err.response?.data as { message?: string | string[] } | undefined

      if (typeof data?.message === 'string') return data.message

      if (Array.isArray(data?.message)) return data.message.join(', ')

      if (err.response?.status === 403) return 'Not a room member'

      if (err.response?.status === 401) return 'Unauthorized'
    }

    return err instanceof Error ? err.message : 'Request failed'
  }
}
