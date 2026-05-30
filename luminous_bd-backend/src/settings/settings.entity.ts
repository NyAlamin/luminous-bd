import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  UpdateDateColumn,
} from "typeorm";

@Entity({ name: "settings" })
export class Settings {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ default: "Luminous BD Ltd" })
  siteName!: string;

  @Column({ default: "Powering a Greener Tomorrow" })
  tagline!: string;

  @Column({ type: "text", default: "Luminous BD Ltd is committed to providing innovative and sustainable electric mobility solutions." })
  description!: string;

  @Column({ default: "info@luminousbd.com" })
  email!: string;

  @Column({ default: "+880 123 456 7890" })
  phone!: string;

  @Column({ default: "House-12, Road-05, Sector-03, Uttara, Dhaka, Bangladesh" })
  address!: string;

  @UpdateDateColumn()
  updatedAt!: Date;
}