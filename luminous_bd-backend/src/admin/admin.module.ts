import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AdminStatsService } from "./admin-stats.service";
import { AdminStatsController } from "./admin-stats.controller";
import { Vehicle } from "../catalog/vehicles/vehicle.entity";
import { Product } from "../catalog/parts/product.entity";
import { Order } from "../orders/order.entity";
import { User } from "../users/user.entity";
import { Inquiry } from "../inquiries/inquiry.entity";

@Module({
  imports: [
    TypeOrmModule.forFeature([Vehicle, Product, Order, User, Inquiry]),
  ],
  controllers: [AdminStatsController],
  providers: [AdminStatsService],
})
export class AdminModule {}