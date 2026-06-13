import { Module } from '@nestjs/common';
import { AuthProxyController } from './auth-proxy.controller';
import { AuthProxyService } from './auth-proxy.service';
import { UsersProxyController } from './users-proxy.controller';

@Module({
  controllers: [AuthProxyController, UsersProxyController],
  providers: [AuthProxyService],
})
export class AuthProxyModule {}
