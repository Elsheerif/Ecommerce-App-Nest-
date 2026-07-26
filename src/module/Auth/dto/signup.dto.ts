import { Transform } from 'class-transformer';
import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsPhoneNumber,
  IsString,
  Length,
  Matches,
  ValidateIf,
} from 'class-validator';
import { Match } from '../../../common/validators/match.decorator';

export enum Gender {
  Male = 'male',
  Female = 'female',
  Other = 'other',
}

export class SignupDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'User name must be text' })
  @IsNotEmpty({ message: 'User name is required' })
  @Length(3, 30, {
    message: 'User name must be between 3 and 30 characters',
  })
  userName!: string;

  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim().toLowerCase() : value,
  )
  @IsEmail({}, { message: 'Email must be a valid email address' })
  email!: string;

  @IsString({ message: 'Password must be text' })
  @Length(8, 32, {
    message: 'Password must be between 8 and 32 characters',
  })
  @Matches(/^(?=.*[A-Za-z])(?=.*\d).+$/, {
    message: 'Password must contain at least one letter and one number',
  })
  password!: string;

  @Match('password', {
    message: 'Confirm password must match password',
  })
  confirmpassword!: string;

  @IsEnum(Gender, {
    message: 'Gender must be one of: male, female, other',
  })
  gender!: Gender;

  @ValidateIf(
    (_, value) => value !== undefined && value !== null && value !== '',
  )
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsPhoneNumber(undefined, {
    message: 'Phone must be a valid phone number',
  })
  phone?: string;
}
