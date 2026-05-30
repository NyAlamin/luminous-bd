import {
  IsString,
  IsNumber,
  IsOptional,
  IsBoolean,
  IsArray,
  Min,
  MinLength,
} from "class-validator";
import { Type } from "class-transformer";

export class CreateProductDto {
  @IsString()
    @MinLength(2)
    name!: string;

  @IsString()
    slug!: string;

  @IsString()
    categorySlug!: string;

  @IsString()
    shortSpec!: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsNumber()
    @Type(() => Number)
    @Min(0)
    price!: number;

  @IsOptional()
  @IsString()
  image?: string;

  @IsOptional()
  @IsBoolean()
  inStock?: boolean;

  @IsOptional()
  @IsArray()
  specs?: { label: string; value: string }[];

  @IsOptional()
  @IsArray()
  features?: string[];

  @IsOptional()
  @IsBoolean()
  isPublished?: boolean;
}