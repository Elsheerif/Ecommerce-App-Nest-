import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './module/Auth/auth.module';
import { UserController } from './user/user.controller';
import { User } from './user/user';
import { UserModule } from './user/user.module';
import { OrderModule } from './order/order.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    AuthModule,
    UserModule,
    OrderModule,
    ConfigModule.forRoot({
      envFilePath: '.env.dev',
    }),
  ],
  controllers: [AppController, UserController],
  providers: [AppService, User],
})
export class AppModule {}
