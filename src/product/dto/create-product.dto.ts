import { Type } from 'class-transformer';
import {
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  IsUUID,
  Length,
  Min,
} from 'class-validator';

export class CreateProductDto {
  @IsString({ message: 'Title must be text' })
  @IsNotEmpty({ message: 'Title is required' })
  @Length(2, 80, { message: 'Title must be between 2 and 80 characters' })
  title!: string;

  @IsString({ message: 'Description must be text' })
  @IsNotEmpty({ message: 'Description is required' })
  @Length(10, 600, {
    message: 'Description must be between 10 and 600 characters',
  })
  description!: string;

  @Type(() => Number)
  @IsNumber({}, { message: 'Price must be a number' })
  @IsPositive({ message: 'Price must be greater than zero' })
  price!: number;

  @Type(() => Number)
  @IsInt({ message: 'Stock must be a whole number' })
  @Min(0, { message: 'Stock cannot be less than zero' })
  stock!: number;

  @IsUUID('4', { message: 'Category id must be a valid uuid' })
  categoryId!: string;

  @IsOptional()
  @IsUUID('4', { message: 'Subcategory id must be a valid uuid' })
  subcategoryId?: string;

  @IsOptional()
  @IsUUID('4', { message: 'Brand id must be a valid uuid' })
  brandId?: string;
}
