import { Injectable } from '@nestjs/common';
import axios, { AxiosInstance } from 'axios';

@Injectable()
export class ChatClientService {
  private readonly client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: process.env.CHAT_SERVICE_URL ?? 'http://localhost:3002',
      timeout: 10000,
    });
  }

  private headers(token: string, correlationId?: string) {
    return {
      Authorization: `Bearer ${token}`,
      ...(correlationId ? { 'x-request-id': correlationId } : {}),
    };
  }

  async createRoom(token: string, name: string) {
    const { data } = await this.client.post('/rooms', { name }, { headers: this.headers(token) });
    return data;
  }

  async joinRoom(token: string, roomId: string) {
    const { data } = await this.client.post(
      `/rooms/${roomId}/members`,
      {},
      { headers: this.headers(token) },
    );
    return data;
  }

  async sendMessage(token: string, roomId: string, content: string) {
    const { data } = await this.client.post(
      `/rooms/${roomId}/messages`,
      { content },
      { headers: this.headers(token) },
    );
    return data;
  }

  async markRead(token: string, messageId: string) {
    const { data } = await this.client.post(
      `/messages/${messageId}/read`,
      {},
      { headers: this.headers(token) },
    );
    return data;
  }

  async checkMembership(token: string, roomId: string) {
    const { data } = await this.client.get(`/rooms/${roomId}/membership`, {
      headers: this.headers(token),
    });
    return data as { isMember: boolean };
  }

  async getMessages(token: string, roomId: string, cursor?: string) {
    const { data } = await this.client.get(`/rooms/${roomId}/messages`, {
      headers: this.headers(token),
      params: { cursor },
    });
    return data;
  }
}
