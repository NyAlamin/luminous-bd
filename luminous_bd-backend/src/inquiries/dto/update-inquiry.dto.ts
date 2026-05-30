import { IsIn, IsOptional, IsString } from "class-validator";

export class UpdateInquiryDto {
  @IsOptional()
  @IsIn(["new", "contacted", "replied"])
  status?: "new" | "contacted" | "replied";

  @IsOptional()
  @IsString()
  adminReply?: string;
}