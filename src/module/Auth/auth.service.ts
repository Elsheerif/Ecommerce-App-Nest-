import { Injectable, UnauthorizedException } from '@nestjs/common';
import { MailService } from '../../shared/mail.service';
import { RedisService } from '../../shared/redis.service';
import { SecurityService } from '../../shared/security.service';
import type { User } from '../../user/entities/user.entity';
import { UserService } from '../../user/user.service';
import { LoginDto } from './dto/login.dto';
import { SignupDto } from './dto/signup.dto';
import { SocialLoginDto } from './dto/social-login.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly securityService: SecurityService,
    private readonly redisService: RedisService,
    private readonly mailService: MailService,
  ) {}

  async signup(signupDto: SignupDto) {
    const user = this.userService.create({
      userName: signupDto.userName,
      email: signupDto.email,
      password: this.securityService.hashPassword(signupDto.password),
      gender: signupDto.gender,
      phone: signupDto.phone,
      role: signupDto.role,
      provider: 'local',
    });

    await this.mailService.sendMail({
      to: user.email,
      subject: 'Welcome to the ecommerce app',
      text: `Hi ${user.userName}, your account is ready.`,
    });

    return this.createAuthResponse(user);
  }

  async login(loginDto: LoginDto) {
    const user = this.userService.findByEmail(loginDto.email);

    if (
      !user ||
      !user.password ||
      !this.securityService.comparePassword(loginDto.password, user.password)
    ) {
      throw new UnauthorizedException('Invalid email or password');
    }

    return this.createAuthResponse(user);
  }

  async socialLogin(socialLoginDto: SocialLoginDto) {
    let user = this.userService.findByEmail(socialLoginDto.email);

    if (!user) {
      user = this.userService.create({
        userName: socialLoginDto.userName,
        email: socialLoginDto.email,
        provider: socialLoginDto.provider,
      });
    }

    return this.createAuthResponse(user);
  }

  async logout(userId: string) {
    await this.redisService.del(`auth:${userId}`);

    return {
      message: 'Logged out successfully',
    };
  }

  private async createAuthResponse(user: User) {
    const token = this.securityService.signToken({
      sub: user.id,
      email: user.email,
      role: user.role,
    });

    await this.redisService.set(`auth:${user.id}`, token, 86400);

    return {
      token,
      user: this.userService.toSafeUser(user),
    };
  }
}
