import { Transform } from 'class-transformer';
import { IsNotEmpty, IsOptional, IsString, Length } from 'class-validator';

export class CreateCategoryDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'Category name must be text' })
  @IsNotEmpty({ message: 'Category name is required' })
  @Length(2, 60, {
    message: 'Category name must be between 2 and 60 characters',
  })
  name!: string;

  @IsOptional()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'Description must be text' })
  @Length(3, 180, {
    message: 'Description must be between 3 and 180 characters',
  })
  description?: string;
}
