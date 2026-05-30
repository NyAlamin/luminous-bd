import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from "typeorm";

@Entity({ name: "wishlist_items" })
export class WishlistItem {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column()
  userId!: string;

  @Column({ type: "varchar" })
  itemType!: "vehicle" | "product";

  @Column()
  itemId!: string;

  @Column()
  itemSlug!: string;

  @Column()
  itemName!: string;

  @Column({ type: "decimal", precision: 12, scale: 2 })
  unitPrice!: number;

  @Column({ nullable: true, type: "varchar" })
  itemImage!: string | null;

  @CreateDateColumn()
  addedAt!: Date;
}