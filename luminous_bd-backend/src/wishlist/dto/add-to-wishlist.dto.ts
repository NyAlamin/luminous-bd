import { IsString, IsNumber, IsIn, IsOptional } from "class-validator";
import { Type } from "class-transformer";

export class AddToWishlistDto {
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
}