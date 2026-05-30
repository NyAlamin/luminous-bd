import { IsIn } from "class-validator";

export class UpdateOrderStatusDto {
  @IsIn(["pending", "processing", "completed", "cancelled"], {
    message: "Status must be one of: pending, processing, completed, cancelled",
  })
  status!: "pending" | "processing" | "completed" | "cancelled";
}