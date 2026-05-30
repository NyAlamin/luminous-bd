import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from "typeorm";
import { Order } from "./order.entity";

@Entity({ name: "order_items" })
export class OrderItem {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @ManyToOne(() => Order, (order) => order.items, { onDelete: "CASCADE" })
  @JoinColumn({ name: "orderId" })
  order!: Order;

  @Column()
  orderId!: string;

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

  @Column()
  quantity!: number;

  @Column({ type: "decimal", precision: 12, scale: 2 })
  subtotal!: number;

  @CreateDateColumn()
  createdAt!: Date;
}