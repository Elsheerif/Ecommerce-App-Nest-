import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPositive,
  IsString,
  MaxLength,
  ValidateIf,
  ValidateNested,
} from 'class-validator';

export enum DeliveryMethod {
  Delivery = 'delivery',
  Pickup = 'pickup',
}

export enum PaymentMethod {
  Cash = 'cash',
  Card = 'card',
}

export class OrderItemDto {
  @IsString({ message: 'Product id must be text' })
  @IsNotEmpty({ message: 'Product id is required' })
  productId!: string;

  @Type(() => Number)
  @IsInt({ message: 'Quantity must be a whole number' })
  @IsPositive({ message: 'Quantity must be greater than zero' })
  quantity!: number;
}

export class CreateOrderDto {
  @IsEnum(DeliveryMethod, {
    message: 'Delivery method must be either delivery or pickup',
  })
  deliveryMethod!: DeliveryMethod;

  @ValidateIf((order) => order.deliveryMethod === DeliveryMethod.Delivery)
  @IsString({ message: 'Address must be text' })
  @IsNotEmpty({ message: 'Address is required for delivery orders' })
  @MaxLength(160, {
    message: 'Address cannot be longer than 160 characters',
  })
  address?: string;

  @ValidateIf((order) => order.deliveryMethod === DeliveryMethod.Pickup)
  @IsString({ message: 'Pickup branch must be text' })
  @IsNotEmpty({ message: 'Pickup branch is required for pickup orders' })
  pickupBranch?: string;

  @IsEnum(PaymentMethod, {
    message: 'Payment method must be either cash or card',
  })
  paymentMethod!: PaymentMethod;

  @IsOptional()
  @IsString({ message: 'Coupon code must be text' })
  @MaxLength(24, {
    message: 'Coupon code cannot be longer than 24 characters',
  })
  couponCode?: string;

  @IsArray({ message: 'Items must be an array' })
  @ArrayMinSize(1, { message: 'Order must contain at least one item' })
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  items!: OrderItemDto[];
}
