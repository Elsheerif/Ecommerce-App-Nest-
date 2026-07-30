import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import { CreateBrandDto } from './dto/create-brand.dto';
import { UpdateBrandDto } from './dto/update-brand.dto';
import { Brand } from './entities/brand.entity';

@Injectable()
export class BrandService {
  private readonly brands: Brand[] = [];

  create(createBrandDto: CreateBrandDto) {
    const slug = this.createSlug(createBrandDto.name);

    if (this.brands.some((brand) => brand.slug === slug)) {
      throw new ConflictException('Brand already exists');
    }

    const brand: Brand = {
      id: randomUUID(),
      name: createBrandDto.name,
      slug,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.brands.push(brand);

    return brand;
  }

  findAll() {
    return this.brands;
  }

  findOne(id: string) {
    const brand = this.brands.find((item) => item.id === id);

    if (!brand) {
      throw new NotFoundException('Brand not found');
    }

    return brand;
  }

  update(id: string, updateBrandDto: UpdateBrandDto) {
    const brand = this.findOne(id);

    if (updateBrandDto.name) {
      const slug = this.createSlug(updateBrandDto.name);
      const exists = this.brands.some(
        (item) => item.slug === slug && item.id !== id,
      );

      if (exists) {
        throw new ConflictException('Brand already exists');
      }

      brand.name = updateBrandDto.name;
      brand.slug = slug;
    }

    brand.updatedAt = new Date();

    return brand;
  }

  remove(id: string) {
    const brand = this.findOne(id);
    this.brands.splice(this.brands.indexOf(brand), 1);

    return {
      message: 'Brand deleted successfully',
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
