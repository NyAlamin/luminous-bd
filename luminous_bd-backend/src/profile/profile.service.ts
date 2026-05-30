import {
  Injectable,
  BadRequestException,
  UnauthorizedException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import * as bcrypt from "bcrypt";
import { UsersService } from "../users/users.service";
import { Order } from "../orders/order.entity";
import { WishlistItem } from "../wishlist/wishlist-item.entity";
import { UpdateProfileDto } from "./dto/update-profile.dto";
import { ChangePasswordDto } from "./dto/change-password.dto";
import { User } from "../users/user.entity";

@Injectable()
export class ProfileService {
  constructor(
    private readonly usersService: UsersService,
    @InjectRepository(Order)
    private readonly orderRepo: Repository<Order>,
    @InjectRepository(WishlistItem)
    private readonly wishlistRepo: Repository<WishlistItem>,
  ) {}

  async getProfile(userId: string) {
    const user = await this.usersService.findByIdOrFail(userId);
    const orderCount = await this.orderRepo.count({ where: { userId } });
    const wishlistCount = await this.wishlistRepo.count({ where: { userId } });

    const recentOrders = await this.orderRepo.find({
      where: { userId },
      order: { createdAt: "DESC" },
      take: 5,
    });

    return {
      ...this.sanitize(user),
      orderCount,
      wishlistCount,
      recentOrders,
    };
  }

  async updateProfile(userId: string, dto: UpdateProfileDto) {
    const user = await this.usersService.findByIdOrFail(userId);
    if (dto.fullName) user.fullName = dto.fullName;
    if (dto.phone !== undefined) user.phone = dto.phone;
    const saved = await this.usersService.updateUser(user.id, user);
    return this.sanitize(saved);
  }

  async changePassword(userId: string, dto: ChangePasswordDto) {
    // Load user with password hash included
    const user = await this.usersService.findByEmailWithPassword(
      (await this.usersService.findByIdOrFail(userId)).email,
    );

    if (!user) throw new UnauthorizedException("User not found");

    const valid = await bcrypt.compare(dto.currentPassword, user.password);
    if (!valid) {
      throw new BadRequestException("Current password is incorrect");
    }

    if (dto.currentPassword === dto.newPassword) {
      throw new BadRequestException(
        "New password must be different from current password",
      );
    }

    const hash = await bcrypt.hash(dto.newPassword, 10);
    await this.usersService.updateUser(userId, { password: hash } as any);

    return { message: "Password changed successfully" };
  }

  private sanitize(user: User) {
    const { password, hashedRefreshToken, ...safe } = user as any;
    return safe;
  }
}
