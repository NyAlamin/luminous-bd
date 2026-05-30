import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { User } from "./user.entity";

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepo: Repository<User>,
  ) {}

  // Used by login. Includes the password hash so we can compare it.
  findByEmailWithPassword(email: string) {
    return this.usersRepo
      .createQueryBuilder("user")
      .leftJoinAndSelect("user.role", "role")
      .addSelect("user.password")
      .where("user.email = :email", { email })
      .getOne();
  }

  // Used everywhere else. Does NOT include the password.
  findByEmail(email: string) {
    return this.usersRepo.findOne({ where: { email } });
  }

  findById(id: string) {
    return this.usersRepo.findOne({ where: { id } });
  }

  async findByIdOrFail(id: string) {
    const user = await this.findById(id);
    if (!user) throw new NotFoundException("User not found");
    return user;
  }

  create(data: Partial<User>) {
    const user = this.usersRepo.create(data);
    return this.usersRepo.save(user);
  }
  // Used by refresh token verification.
  findByIdWithRefreshToken(id: string) {
    return this.usersRepo
      .createQueryBuilder("user")
      .leftJoinAndSelect("user.role", "role")
      .addSelect("user.hashedRefreshToken")
      .where("user.id = :id", { id })
      .getOne();
  }

  // Used on login (set), refresh (rotate), and logout (clear, by passing null).
  updateRefreshToken(userId: string, hashedToken: string | null) {
    return this.usersRepo.update(userId, { hashedRefreshToken: hashedToken });
  }

  // Admin: get all users
  findAll(): Promise<User[]> {
    return this.usersRepo.find({ order: { createdAt: "DESC" } });
  }

  // Admin: update a user's role, status, or profile
  async updateUser(id: string, data: Partial<User>): Promise<User> {
    const user = await this.findByIdOrFail(id);
    Object.assign(user, data);
    return this.usersRepo.save(user);
  }

  // Admin: delete a user
  async removeUser(id: string): Promise<{ message: string }> {
    const user = await this.findByIdOrFail(id);
    await this.usersRepo.remove(user);
    return { message: "User deleted successfully" };
  }
}