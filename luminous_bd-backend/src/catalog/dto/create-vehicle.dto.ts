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

export class CreateVehicleDto {
  @IsString()
    @MinLength(2)
    name!: string;

  @IsString()
    slug!: string;

  @IsString()
    category!: string;

  @IsString()
    shortDescription!: string;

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

  @IsString()
    range!: string;

  @IsString()
    chargeTime!: string;

  @IsString()
    topSpeed!: string;

  @IsNumber()
    @Type(() => Number)
    passengerCapacity!: number;

  @IsOptional()
  @IsString()
  batteryType?: string;

  @IsOptional()
  @IsString()
  motorType?: string;

  @IsOptional()
  @IsString()
  loadCapacity?: string;

  @IsOptional()
  @IsString()
  warranty?: string;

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