import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello() {
    return {
      message: 'Ecommerce API is running',
    };
  }

  getExecutionOrder() {
    return [
      'middleware',
      'guards',
      'interceptors before controller',
      'pipes',
      'controller',
      'service',
      'interceptors after controller',
      'exception filter when an error happens',
    ];
  }
}
