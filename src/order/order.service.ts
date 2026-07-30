import { Injectable } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';

@Injectable()
export class OrderService {
  create(createOrderDto: CreateOrderDto) {
    return {
      message: 'Order created successfully',
      order: createOrderDto,
    };
  }

  findAll() {
    return [];
  }

  findOne(id: number) {
    return {
      id,
      message: 'Order details',
    };
  }

  update(id: number, updateOrderDto: UpdateOrderDto) {
    return {
      id,
      message: 'Order updated successfully',
      order: updateOrderDto,
    };
  }

  remove(id: number) {
    return {
      id,
      message: 'Order removed successfully',
    };
  }
}
