import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import { CategoryService } from '../category/category.service';
import { CreateSubcategoryDto } from './dto/create-subcategory.dto';
import { UpdateSubcategoryDto } from './dto/update-subcategory.dto';
import { Subcategory } from './entities/subcategory.entity';

@Injectable()
export class SubcategoryService {
  private readonly subcategories: Subcategory[] = [];

  constructor(private readonly categoryService: CategoryService) {}

  create(createSubcategoryDto: CreateSubcategoryDto) {
    this.categoryService.findOne(createSubcategoryDto.categoryId);
    const slug = this.createSlug(createSubcategoryDto.name);
    const exists = this.subcategories.some(
      (item) =>
        item.slug === slug &&
        item.categoryId === createSubcategoryDto.categoryId,
    );

    if (exists) {
      throw new ConflictException(
        'Subcategory already exists in this category',
      );
    }

    const subcategory: Subcategory = {
      id: randomUUID(),
      name: createSubcategoryDto.name,
      slug,
      categoryId: createSubcategoryDto.categoryId,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.subcategories.push(subcategory);

    return subcategory;
  }

  findAll() {
    return this.subcategories;
  }

  findOne(id: string) {
    const subcategory = this.subcategories.find((item) => item.id === id);

    if (!subcategory) {
      throw new NotFoundException('Subcategory not found');
    }

    return subcategory;
  }

  update(id: string, updateSubcategoryDto: UpdateSubcategoryDto) {
    const subcategory = this.findOne(id);

    if (updateSubcategoryDto.categoryId) {
      this.categoryService.findOne(updateSubcategoryDto.categoryId);
      subcategory.categoryId = updateSubcategoryDto.categoryId;
    }

    if (updateSubcategoryDto.name) {
      subcategory.name = updateSubcategoryDto.name;
      subcategory.slug = this.createSlug(updateSubcategoryDto.name);
    }

    subcategory.updatedAt = new Date();

    return subcategory;
  }

  remove(id: string) {
    const subcategory = this.findOne(id);
    this.subcategories.splice(this.subcategories.indexOf(subcategory), 1);

    return {
      message: 'Subcategory deleted successfully',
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
