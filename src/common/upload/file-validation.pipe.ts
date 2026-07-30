import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common';

type FileValidationOptions = {
  required?: boolean;
  maxSize?: number;
};

@Injectable()
export class FileValidationPipe implements PipeTransform {
  constructor(private readonly options: FileValidationOptions = {}) {}

  transform(file: any) {
    const required = this.options.required ?? false;
    const maxSize = this.options.maxSize ?? 2 * 1024 * 1024;

    if (!file && required) {
      throw new BadRequestException('File is required');
    }

    if (!file) {
      return file;
    }

    if (!file.mimetype?.startsWith('image/')) {
      throw new BadRequestException('Only image files are allowed');
    }

    if (file.size > maxSize) {
      throw new BadRequestException('File size must be less than 2MB');
    }

    return file;
  }
}
