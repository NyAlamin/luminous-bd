import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from "typeorm";
import { Cart } from "./cart.entity";

export type ItemType = "vehicle" | "product";

@Entity({ name: "cart_items" })
export class CartItem {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @ManyToOne(() => Cart, (cart) => cart.items, { onDelete: "CASCADE" })
  @JoinColumn({ name: "cartId" })
  cart!: Cart;

  @Column()
  cartId!: string;

  @Column({ type: "varchar" })
  itemType!: ItemType;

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

  @Column({ default: 1 })
  quantity!: number;

  @CreateDateColumn()
  createdAt!: Date;
}