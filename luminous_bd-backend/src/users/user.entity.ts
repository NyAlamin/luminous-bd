import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from "typeorm";
import { Role } from "../roles/role.entity";

@Entity({ name: "users" })
export class User {
    
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column()
  fullName!: string;

  @Column({ unique: true })
  email!: string;

  // We never want this column returned by default in queries
  @Column({ select: false })
  password!: string;

  @Column({ nullable: true })
  phone!: string;

  @Column({ default: true })
  isActive!: boolean;

  @ManyToOne(() => Role, (role) => role.users, { eager: true })
  @JoinColumn({ name: "roleId" })
  role!: Role;

  @Column()
  roleId!: string;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
 
  // Stored hashed so logout can truly invalidate the refresh token.
  @Column({ select: false, nullable: true, type: "text" })
  hashedRefreshToken: string | null = null;
  
}