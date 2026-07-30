import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { BrandService } from '../brand/brand.service';
import { CategoryService } from '../category/category.service';
import { SubcategoryService } from '../subcategory/subcategory.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity';

@Injectable()
export class ProductService {
  private readonly products: Product[] = [];

  constructor(
    private readonly categoryService: CategoryService,
    private readonly subcategoryService: SubcategoryService,
    private readonly brandService: BrandService,
  ) {}

  create(createProductDto: CreateProductDto, file?: any) {
    this.validateRelations(createProductDto);

    const product: Product = {
      id: randomUUID(),
      title: createProductDto.title,
      slug: this.createSlug(createProductDto.title),
      description: createProductDto.description,
      price: createProductDto.price,
      stock: createProductDto.stock,
      categoryId: createProductDto.categoryId,
      subcategoryId: createProductDto.subcategoryId,
      brandId: createProductDto.brandId,
      image: file ? `/files/products/${file.filename}` : undefined,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.products.push(product);

    return product;
  }

  findAll() {
    return this.products;
  }

  findOne(id: string) {
    const product = this.products.find((item) => item.id === id);

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    return product;
  }

  update(id: string, updateProductDto: UpdateProductDto, file?: any) {
    const product = this.findOne(id);
    this.validateRelations(updateProductDto);

    if (updateProductDto.title) {
      product.title = updateProductDto.title;
      product.slug = this.createSlug(updateProductDto.title);
    }

    if (updateProductDto.description !== undefined) {
      product.description = updateProductDto.description;
    }

    if (updateProductDto.price !== undefined) {
      product.price = updateProductDto.price;
    }

    if (updateProductDto.stock !== undefined) {
      product.stock = updateProductDto.stock;
    }

    if (updateProductDto.categoryId !== undefined) {
      product.categoryId = updateProductDto.categoryId;
    }

    if (updateProductDto.subcategoryId !== undefined) {
      product.subcategoryId = updateProductDto.subcategoryId;
    }

    if (updateProductDto.brandId !== undefined) {
      product.brandId = updateProductDto.brandId;
    }

    if (file) {
      product.image = `/files/products/${file.filename}`;
    }

    product.updatedAt = new Date();

    return product;
  }

  remove(id: string) {
    const product = this.findOne(id);
    this.products.splice(this.products.indexOf(product), 1);

    return {
      message: 'Product deleted successfully',
    };
  }

  private validateRelations(dto: Partial<CreateProductDto>) {
    if (dto.categoryId) {
      this.categoryService.findOne(dto.categoryId);
    }

    if (dto.subcategoryId) {
      this.subcategoryService.findOne(dto.subcategoryId);
    }

    if (dto.brandId) {
      this.brandService.findOne(dto.brandId);
    }
  }

  private createSlug(value: string) {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }
}
