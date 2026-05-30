import { IsOptional, IsString } from "class-validator";

export class CreateOrderDto {
  @IsOptional()
  @IsString()
  deliveryAddress?: string;

  @IsOptional()
  @IsString()
  notes?: string;
}