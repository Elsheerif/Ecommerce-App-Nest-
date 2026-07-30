import { Transform } from 'class-transformer';
import { IsNotEmpty, IsString, Length } from 'class-validator';

export class CreateBrandDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'Brand name must be text' })
  @IsNotEmpty({ message: 'Brand name is required' })
  @Length(2, 60, { message: 'Brand name must be between 2 and 60 characters' })
  name!: string;
}
