import { Module } from '@nestjs/common';
import { Auth\Service } from './auth/.service';
import { AuthController } from './auth.controller';

@Module({
  providers: [Auth\Service],
  controllers: [AuthController]
})
export class AuthModule {}
