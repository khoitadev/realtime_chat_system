import { HttpException, Injectable, ServiceUnavailableException } from '@nestjs/common';
import axios, { AxiosInstance, isAxiosError } from 'axios';

@Injectable()
export class AuthProxyService {
  private readonly client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: process.env.AUTH_SERVICE_URL ?? 'http://localhost:3001',
      timeout: 10000,
    });
  }

  private rethrowAxios(err: unknown): never {
    if (isAxiosError(err)) {
      if (!err.response) {
        throw new ServiceUnavailableException('Auth service unavailable');
      }
      throw new HttpException(
        err.response.data ?? { message: err.message },
        err.response.status,
      );
    }
    throw err;
  }

  async forward(path: string, body: unknown, headers?: Record<string, string>) {
    try {
      const { data } = await this.client.post(path, body, { headers });
      return data;
    } catch (err) {
      this.rethrowAxios(err);
    }
  }

  async forwardWithAuth(
    method: 'get' | 'patch' | 'post',
    path: string,
    token: string,
    body?: unknown,
  ) {
    try {
      const { data } = await this.client.request({
        method,
        url: path,
        data: body,
        headers: { Authorization: `Bearer ${token}` },
      });
      return data;
    } catch (err) {
      this.rethrowAxios(err);
    }
  }
}
