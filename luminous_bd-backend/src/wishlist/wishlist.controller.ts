import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  UseGuards,
} from "@nestjs/common";
import { WishlistService } from "./wishlist.service";
import { AddToWishlistDto } from "./dto/add-to-wishlist.dto";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { CurrentUser } from "../auth/decorators/current-user.decorator";
import { User } from "../users/user.entity";

@Controller("wishlist")
@UseGuards(JwtAuthGuard)
export class WishlistController {
  constructor(private readonly wishlistService: WishlistService) {}

  @Get()
  getWishlist(@CurrentUser() user: User) {
    return this.wishlistService.getWishlist(user.id);
  }

  @Post("toggle")
  toggle(@CurrentUser() user: User, @Body() dto: AddToWishlistDto) {
    return this.wishlistService.toggle(user.id, dto);
  }

  @Get("check/:slug")
  check(@CurrentUser() user: User, @Param("slug") slug: string) {
    return this.wishlistService.isWishlisted(user.id, slug);
  }
}