export enum UserRole {
  User = 'user',
  Admin = 'admin',
}

export enum Gender {
  Male = 'male',
  Female = 'female',
  Other = 'other',
}

export type User = {
  id: string;
  userName: string;
  email: string;
  password?: string;
  gender?: Gender;
  phone?: string;
  role: UserRole;
  provider: 'local' | 'google' | 'facebook';
  createdAt: Date;
};

export type SafeUser = Omit<User, 'password'>;
