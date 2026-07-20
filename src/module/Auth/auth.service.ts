import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {
  getAuthPage() {
    return 'auth Page';
  }
}
