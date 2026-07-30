import { Transform } from 'class-transformer';
import { IsEmail, IsEnum, IsNotEmpty, IsString, Length } from 'class-validator';

export enum SocialProvider {
  Google = 'google',
  Facebook = 'facebook',
}

export class SocialLoginDto {
  @IsEnum(SocialProvider, {
    message: 'Provider must be google or facebook',
  })
  provider!: SocialProvider;

  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim().toLowerCase() : value,
  )
  @IsEmail({}, { message: 'Email must be a valid email address' })
  email!: string;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'User name must be text' })
  @IsNotEmpty({ message: 'User name is required' })
  @Length(3, 30, {
    message: 'User name must be between 3 and 30 characters',
  })
  userName!: string;
}
