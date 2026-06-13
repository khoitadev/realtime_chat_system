import { Body, Controller, Post } from '@nestjs/common';
import { AuthProxyService } from './auth-proxy.service';

@Controller('api/auth')
export class AuthProxyController {
  constructor(private readonly proxy: AuthProxyService) {}

  @Post('register')
  register(@Body() body: unknown) {
    return this.proxy.forward('/auth/register', body);
  }

  @Post('login')
  login(@Body() body: unknown) {
    return this.proxy.forward('/auth/login', body);
  }

  @Post('refresh')
  refresh(@Body() body: unknown) {
    return this.proxy.forward('/auth/refresh', body);
  }

  @Post('logout')
  logout(@Body() body: unknown) {
    return this.proxy.forward('/auth/logout', body);
  }
}
