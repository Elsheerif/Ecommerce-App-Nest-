import { Module } from '@nestjs/common';
import { CategoryModule } from '../category/category.module';
import { UserModule } from '../user/user.module';
import { SubcategoryController } from './subcategory.controller';
import { SubcategoryService } from './subcategory.service';

@Module({
  imports: [CategoryModule, UserModule],
  controllers: [SubcategoryController],
  providers: [SubcategoryService],
  exports: [SubcategoryService],
})
export class SubcategoryModule {}
