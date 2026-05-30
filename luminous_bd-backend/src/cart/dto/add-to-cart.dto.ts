import {
  IsString,
  IsNumber,
  IsIn,
  IsOptional,
  Min,
} from "class-validator";
import { Type } from "class-transformer";

export class AddToCartDto {
  @IsIn(["vehicle", "product"])
  itemType!: "vehicle" | "product";

  @IsString()
  itemId!: string;

  @IsString()
  itemSlug!: string;

  @IsString()
  itemName!: string;

  @IsNumber()
  @Type(() => Number)
  unitPrice!: number;

  @IsOptional()
  @IsString()
  itemImage?: string;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  @Min(1)
  quantity?: number;
}