import { Module } from '@nestjs/common';
import { BrandModule } from '../brand/brand.module';
import { CategoryModule } from '../category/category.module';
import { SubcategoryModule } from '../subcategory/subcategory.module';
import { UserModule } from '../user/user.module';
import { ProductController } from './product.controller';
import { ProductService } from './product.service';

@Module({
  imports: [CategoryModule, SubcategoryModule, BrandModule, UserModule],
  controllers: [ProductController],
  providers: [ProductService],
})
export class ProductModule {}
