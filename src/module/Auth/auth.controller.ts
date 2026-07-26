import {
  Controller,
  Get,
  Post,
  Body,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignupDto } from './dto/signup.dto';

@Controller('auth')
export class AuthController {
  constructor(private _AuthService: AuthService) {}

  @Get()
  getAuthPage() {
    return this._AuthService.getAuthPage();
  }
  @HttpCode(HttpStatus.OK)
  @Post('signup/:id')
  signup(@Body() bodyData: SignupDto) {
    console.log(bodyData);
    return 'login';
  }
}
