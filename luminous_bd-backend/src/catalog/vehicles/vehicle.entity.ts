import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from "typeorm";

@Entity({ name: "vehicles" })
export class Vehicle {
  @PrimaryGeneratedColumn("uuid")
    id!: string;

  @Column({ unique: true })
    slug!: string;

  @Column()
    name!: string;

  @Column()
    category!: string;

  @Column({ type: "text" })
    shortDescription!: string;

  @Column({ type: "text", nullable: true })
    description!: string | null;

  @Column({ type: "decimal", precision: 12, scale: 2 })
    price!: number;

  @Column({type: "varchar" , nullable: true })
    image!: string | null;

  @Column()
    range!: string;

  @Column()
    chargeTime!: string;

  @Column()
    topSpeed!: string;

  @Column()
    passengerCapacity!: number;

  @Column({ type: "varchar" ,  nullable: true })
    batteryType!: string | null;

  @Column({ type: "varchar" ,  nullable: true })
    motorType!: string | null;

  @Column({ type: "varchar" ,  nullable: true })
    loadCapacity!: string | null;

  @Column({ type: "varchar" ,  nullable: true })
    warranty!: string | null;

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