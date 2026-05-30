import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  UseGuards,
} from "@nestjs/common";
import { UsersService } from "./users.service";
import { UpdateUserDto } from "./dto/update-user.dto";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { RolesGuard } from "../auth/guards/roles.guard";
import { Roles } from "../auth/decorators/roles.decorator";
import { CurrentUser } from "../auth/decorators/current-user.decorator";
import { User } from "./user.entity";

@Controller("users")
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles("Super Admin", "Admin")
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // Get all users
  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  // Get one user by id
  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.usersService.findByIdOrFail(id);
  }

  // Update role, status, or profile
  @Patch(":id")
  update(@Param("id") id: string, @Body() dto: UpdateUserDto) {
    return this.usersService.updateUser(id, dto);
  }

  // Delete a user (Super Admin only)
  @Roles("Super Admin")
  @Delete(":id")
  remove(
    @Param("id") id: string,
    @CurrentUser() currentUser: User,
  ) {
    // Prevent self-deletion
    if (id === currentUser.id) {
      throw new Error("You cannot delete your own account");
    }
    return this.usersService.removeUser(id);
  }
}