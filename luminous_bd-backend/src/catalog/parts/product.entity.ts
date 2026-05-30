import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from "typeorm";
import { PartCategory } from "./part-category.entity";

@Entity({ name: "products" })
export class Product {
  @PrimaryGeneratedColumn("uuid")
    id!: string;

  @Column({ unique: true })
    slug!: string;

  @Column()
    name!: string;

  @Column()
    categorySlug!: string;

  @Column()
    categoryId!: string;

  @ManyToOne(() => PartCategory, (cat) => cat.products, { eager: true })
    @JoinColumn({ name: "categoryId" })
    category!: PartCategory;

  @Column({ type: "text" })
    shortSpec!: string;

  @Column({ type: "text", nullable: true })
    description!: string | null;

  @Column({ type: "decimal", precision: 12, scale: 2 })
    price!: number;

  @Column({ type: "varchar" , nullable: true })
    image!: string | null;

  @Column({ default: true })
    inStock!: boolean;

  @Column({ type: "jsonb", nullable: true })
    specs!: { label: string; value: string; }[] | null;

  @Column({ type: "jsonb", nullable: true })
    features!: string[] | null;

  @Column({ default: true })
    isPublished!: boolean;

  @CreateDateColumn()
    createdAt!: Date;

  @UpdateDateColumn()
    updatedAt!: Date;
}