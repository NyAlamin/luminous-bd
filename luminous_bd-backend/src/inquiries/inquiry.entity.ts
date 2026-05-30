import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from "typeorm";

export type InquiryStatus = "new" | "contacted" | "replied";

@Entity({ name: "inquiries" })
export class Inquiry {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column()
  name!: string;

  @Column()
  email!: string;

  @Column({ nullable: true, type: "varchar" })
  phone!: string | null;

  @Column()
  subject!: string;

  @Column({ type: "text" })
  body!: string;

  @Column({ type: "varchar", default: "new" })
  status!: InquiryStatus;

  // Optional: which vehicle or product this inquiry is about
  @Column({ nullable: true, type: "varchar" })
  relatedItemSlug!: string | null;

  @Column({ nullable: true, type: "varchar" })
  relatedItemType!: string | null;

  // Admin reply stored here when sent
  @Column({ nullable: true, type: "text" })
  adminReply!: string | null;

  @Column({ nullable: true, type: "varchar" })
  repliedAt!: string | null;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}