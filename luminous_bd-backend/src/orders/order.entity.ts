import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
} from "typeorm";
import { OrderItem } from "./order-item.entity";

export type OrderStatus = "pending" | "processing" | "completed" | "cancelled";

@Entity({ name: "orders" })
export class Order {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ unique: true })
  orderNumber!: string;

  @Column()
  userId!: string;

  @Column()
  customerName!: string;

  @Column()
  customerEmail!: string;

  @Column({ nullable: true, type: "varchar" })
  customerPhone!: string | null;

  @Column({ nullable: true, type: "varchar" })
  deliveryAddress!: string | null;

  @Column({ type: "varchar", default: "pending" })
  status!: OrderStatus;

  @Column({ type: "decimal", precision: 12, scale: 2 })
  totalAmount!: number;

  @Column({ nullable: true, type: "text" })
  notes!: string | null;

  @OneToMany(() => OrderItem, (item) => item.order, {
    cascade: true,
    eager: true,
  })
  items!: OrderItem[];

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}