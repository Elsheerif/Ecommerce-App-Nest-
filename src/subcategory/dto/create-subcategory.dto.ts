import { Transform } from 'class-transformer';
import { IsNotEmpty, IsString, IsUUID, Length } from 'class-validator';

export class CreateSubcategoryDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'Subcategory name must be text' })
  @IsNotEmpty({ message: 'Subcategory name is required' })
  @Length(2, 60, {
    message: 'Subcategory name must be between 2 and 60 characters',
  })
  name!: string;

  @IsUUID('4', { message: 'Category id must be a valid uuid' })
  categoryId!: string;
}
