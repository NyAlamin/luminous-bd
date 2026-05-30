import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ProfileService } from "./profile.service";
import { ProfileController } from "./profile.controller";
import { UsersModule } from "../users/users.module";
import { Order } from "../orders/order.entity";
import { WishlistItem } from "../wishlist/wishlist-item.entity";

@Module({
  imports: [
    UsersModule,
    TypeOrmModule.forFeature([Order, WishlistItem]),
  ],
  controllers: [ProfileController],
  providers: [ProfileService],
})
export class ProfileModule {}