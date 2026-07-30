import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import { CreateUserDto } from './dto/create-user.dto';
import { SafeUser, User, UserRole } from './entities/user.entity';

@Injectable()
export class UserService {
  private readonly users: User[] = [];

  create(createUserDto: CreateUserDto) {
    const exists = this.findByEmail(createUserDto.email);

    if (exists) {
      throw new ConflictException('Email already exists');
    }

    const user: User = {
      id: randomUUID(),
      userName: createUserDto.userName,
      email: createUserDto.email,
      password: createUserDto.password,
      gender: createUserDto.gender,
      phone: createUserDto.phone,
      role: createUserDto.role ?? UserRole.User,
      provider: createUserDto.provider ?? 'local',
      createdAt: new Date(),
    };

    this.users.push(user);

    return user;
  }

  findAll() {
    return this.users.map((user) => this.toSafeUser(user));
  }

  findById(id: string) {
    return this.users.find((user) => user.id === id);
  }

  findByEmail(email: string) {
    return this.users.find((user) => user.email === email);
  }

  getProfile(id: string) {
    const user = this.findById(id);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return this.toSafeUser(user);
  }

  toSafeUser(user: User): SafeUser {
    const safeUser = { ...user };
    delete safeUser.password;

    return safeUser;
  }
}
