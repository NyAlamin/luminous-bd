import { IsEmail, IsOptional, IsString, MinLength, Matches} from "class-validator";

export class RegisterDto {
  @IsString()
    @MinLength(2, { message: "Full name must be at least 2 characters" })
    fullName!: string;

  @IsEmail({}, { message: "Enter a valid email" })
    email!: string;

  @IsString()
    @MinLength(6, { message: "Password must be at least 6 characters" })
    password!: string;

@IsOptional()
  @IsString()
  @Matches(/^01[3-9]\d{8}$/, {
    message: "Enter a valid Bangladeshi phone number (e.g. 01712345678)",
  })
  phone?: string;
}