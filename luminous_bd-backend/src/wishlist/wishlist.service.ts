import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { WishlistItem } from "./wishlist-item.entity";
import { AddToWishlistDto } from "./dto/add-to-wishlist.dto";

@Injectable()
export class WishlistService {
  constructor(
    @InjectRepository(WishlistItem)
    private readonly repo: Repository<WishlistItem>,
  ) {}

  getWishlist(userId: string) {
    return this.repo.find({
      where: { userId },
      order: { addedAt: "DESC" },
    });
  }

  async toggle(userId: string, dto: AddToWishlistDto) {
    // If already wishlisted, remove it (toggle off).
    const existing = await this.repo.findOne({
      where: { userId, itemSlug: dto.itemSlug, itemType: dto.itemType },
    });

    if (existing) {
      await this.repo.remove(existing);
      return { wishlisted: false, message: "Removed from wishlist" };
    }

    // Not in wishlist yet, add it (toggle on).
    const item = this.repo.create({
      userId,
      itemType: dto.itemType,
      itemId: dto.itemId,
      itemSlug: dto.itemSlug,
      itemName: dto.itemName,
      unitPrice: dto.unitPrice,
      itemImage: dto.itemImage ?? null,
    });
    await this.repo.save(item);
    return { wishlisted: true, message: "Added to wishlist" };
  }

  async isWishlisted(userId: string, itemSlug: string) {
    const item = await this.repo.findOne({
      where: { userId, itemSlug },
    });
    return { wishlisted: !!item };
  }

  remove(userId: string, itemSlug: string) {
    return this.toggle(userId, { itemSlug } as any);
  }
}