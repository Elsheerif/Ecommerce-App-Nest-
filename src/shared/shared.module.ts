import { Global, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MailService } from './mail.service';
import { RedisService } from './redis.service';
import { SecurityService } from './security.service';

@Global()
@Module({
  imports: [ConfigModule],
  providers: [SecurityService, RedisService, MailService],
  exports: [SecurityService, RedisService, MailService],
})
export class SharedModule {}
