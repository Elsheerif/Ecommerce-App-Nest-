import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Res,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import type { Response } from 'express';
import { join } from 'path';
import { Auth } from '../common/decorators/auth.decorator';
import { FileValidationPipe } from '../common/upload/file-validation.pipe';
import { multerOptions } from '../common/upload/multer.options';
import { UserRole } from '../user/entities/user.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { ProductService } from './product.service';

@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Auth(UserRole.Admin)
  @Post()
  @UseInterceptors(FileInterceptor('image', multerOptions('products')))
  create(
    @Body() createProductDto: CreateProductDto,
    @UploadedFile(new FileValidationPipe({ required: false })) file: any,
  ) {
    return this.productService.create(createProductDto, file);
  }

  @Get()
  findAll() {
    return this.productService.findAll();
  }

  @Get('file/:fileName')
  displayFile(@Param('fileName') fileName: string, @Res() response: Response) {
    return response.sendFile(
      join(process.cwd(), 'uploads', 'products', fileName),
    );
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.productService.findOne(id);
  }

  @Auth(UserRole.Admin)
  @Patch(':id')
  @UseInterceptors(FileInterceptor('image', multerOptions('products')))
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateProductDto: UpdateProductDto,
    @UploadedFile(new FileValidationPipe({ required: false })) file: any,
  ) {
    return this.productService.update(id, updateProductDto, file);
  }

  @Auth(UserRole.Admin)
  @Delete(':id')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.productService.remove(id);
  }
}
