import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createHmac, randomBytes, scryptSync, timingSafeEqual } from 'crypto';

type JwtPayload = Record<string, unknown> & {
  sub: string;
  email: string;
  role: string;
  exp?: number;
};

@Injectable()
export class SecurityService {
  constructor(private readonly configService: ConfigService) {}

  hashPassword(password: string) {
    const salt = randomBytes(16).toString('hex');
    const hash = scryptSync(password, salt, 64).toString('hex');

    return `${salt}.${hash}`;
  }

  comparePassword(password: string, savedPassword: string) {
    const [salt, hash] = savedPassword.split('.');

    if (!salt || !hash) {
      return false;
    }

    const hashedPassword = scryptSync(password, salt, 64);
    const savedHash = Buffer.from(hash, 'hex');

    if (hashedPassword.length !== savedHash.length) {
      return false;
    }

    return timingSafeEqual(hashedPassword, savedHash);
  }

  signToken(payload: Omit<JwtPayload, 'exp'>) {
    const header = this.toBase64Url({ alg: 'HS256', typ: 'JWT' });
    const expiresIn = Number(this.configService.get('JWT_EXPIRES_IN') ?? 86400);
    const body = this.toBase64Url({
      ...payload,
      exp: Math.floor(Date.now() / 1000) + expiresIn,
    });
    const signature = this.createSignature(`${header}.${body}`);

    return `${header}.${body}.${signature}`;
  }

  verifyToken(token: string) {
    const [header, body, signature] = token.split('.');

    if (!header || !body || !signature) {
      throw new UnauthorizedException('Invalid token');
    }

    const expectedSignature = this.createSignature(`${header}.${body}`);

    if (signature !== expectedSignature) {
      throw new UnauthorizedException('Invalid token');
    }

    const payload = JSON.parse(
      Buffer.from(body, 'base64url').toString('utf8'),
    ) as JwtPayload;

    if (payload.exp && payload.exp < Math.floor(Date.now() / 1000)) {
      throw new UnauthorizedException('Token expired');
    }

    return payload;
  }

  private createSignature(value: string) {
    return createHmac('sha256', this.secret).update(value).digest('base64url');
  }

  private toBase64Url(value: Record<string, unknown>) {
    return Buffer.from(JSON.stringify(value)).toString('base64url');
  }

  private get secret() {
    return this.configService.get<string>('JWT_SECRET') ?? 'local-secret';
  }
}
