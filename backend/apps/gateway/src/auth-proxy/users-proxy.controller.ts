import {
  Body,
  Controller,
  Get,
  Headers,
  Patch,
  Post,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthProxyService } from './auth-proxy.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { LookupUsersDto } from './dto/lookup-users.dto';

@Controller('api/users')
export class UsersProxyController {
  constructor(private readonly proxy: AuthProxyService) {}

  private bearer(authorization?: string): string {
    if (!authorization?.startsWith('Bearer ')) {
      throw new UnauthorizedException('Missing bearer token');
    }
    return authorization.slice(7);
  }

  @Get('me')
  getMe(@Headers('authorization') authorization?: string) {
    return this.proxy.forwardWithAuth('get', '/auth/me', this.bearer(authorization));
  }

  @Patch('me')
  patchMe(
    @Headers('authorization') authorization: string | undefined,
    @Body() body: UpdateProfileDto,
  ) {
    return this.proxy.forwardWithAuth('patch', '/auth/me', this.bearer(authorization), body);
  }

  @Post('lookup')
  lookup(
    @Headers('authorization') authorization: string | undefined,
    @Body() body: LookupUsersDto,
  ) {
    return this.proxy.forwardWithAuth('post', '/auth/users/lookup', this.bearer(authorization), body);
  }
}
