import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  CreateDateColumn,
} from "typeorm";
import { Product } from "./product.entity";
import { StdioNull } from "child_process";

@Entity({ name: "part_categories" })
export class PartCategory {
  @PrimaryGeneratedColumn("uuid")
    id!: string;

  @Column({ unique: true })
    slug!: string;

  @Column()
    name!: string;

  @Column({ type: "text", nullable: true })
    description!: string | null;

  @Column({ type: "varchar" , nullable: true })
    image!: string | null;

  @Column({ default: 0 })
    productCount!: number;

  @Column({ default: 0, type: "decimal", precision: 12, scale: 2 })
    priceFrom!: number;

  @OneToMany(() => Product, (product) => product.category)
    products!: Product[];

  @CreateDateColumn()
    createdAt!: Date;
}