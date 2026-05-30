import {
  IsEmail,
  IsIn,
  IsOptional,
  IsString,
  MinLength,
} from "class-validator";

export class CreateInquiryDto {
  @IsString()
  @MinLength(2)
  name!: string;

  @IsEmail({}, { message: "Enter a valid email" })
  email!: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsString()
  @MinLength(3)
  subject!: string;

  @IsString()
  @MinLength(10, { message: "Message must be at least 10 characters" })
  body!: string;

  @IsOptional()
  @IsString()
  relatedItemSlug?: string;

  @IsOptional()
  @IsIn(["vehicle", "product"])
  relatedItemType?: string;
}