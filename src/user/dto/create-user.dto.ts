import { Gender, UserRole } from '../entities/user.entity';

export class CreateUserDto {
  userName!: string;
  email!: string;
  password?: string;
  gender?: Gender;
  phone?: string;
  role?: UserRole;
  provider?: 'local' | 'google' | 'facebook';
}
