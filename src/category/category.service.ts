import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { Category } from './entities/category.entity';

@Injectable()
export class CategoryService {
  private readonly categories: Category[] = [];

  create(createCategoryDto: CreateCategoryDto) {
    const slug = this.createSlug(createCategoryDto.name);

    if (this.categories.some((category) => category.slug === slug)) {
      throw new ConflictException('Category already exists');
    }

    const category: Category = {
      id: randomUUID(),
      name: createCategoryDto.name,
      slug,
      description: createCategoryDto.description,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.categories.push(category);

    return category;
  }

  findAll() {
    return this.categories;
  }

  findOne(id: string) {
    const category = this.categories.find((item) => item.id === id);

    if (!category) {
      throw new NotFoundException('Category not found');
    }

    return category;
  }

  update(id: string, updateCategoryDto: UpdateCategoryDto) {
    const category = this.findOne(id);

    if (updateCategoryDto.name) {
      const slug = this.createSlug(updateCategoryDto.name);
      const slugExists = this.categories.some(
        (item) => item.slug === slug && item.id !== id,
      );

      if (slugExists) {
        throw new ConflictException('Category already exists');
      }

      category.name = updateCategoryDto.name;
      category.slug = slug;
    }

    if (updateCategoryDto.description !== undefined) {
      category.description = updateCategoryDto.description;
    }

    category.updatedAt = new Date();

    return category;
  }

  remove(id: string) {
    const category = this.findOne(id);
    this.categories.splice(this.categories.indexOf(category), 1);

    return {
      message: 'Category deleted successfully',
    };
  }

  private createSlug(value: string) {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }
}
