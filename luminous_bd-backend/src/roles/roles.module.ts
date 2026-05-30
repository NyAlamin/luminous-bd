import { Module, OnModuleInit } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Role } from "./role.entity";
import { RolesService } from "./roles.service";
import { RolesController } from "./roles.controller";

export const DEFAULT_ROLES = [
  { name: "Super Admin", description: "Full access to everything." },
  { name: "Admin", description: "Manage catalog and orders." },
  { name: "Editor", description: "Edit content and catalog entries." },
  { name: "Moderator", description: "Handle inquiries and messages." },
  { name: "Customer", description: "End user with shop access." },
];

@Module({
  imports: [TypeOrmModule.forFeature([Role])],
  controllers: [RolesController],
  providers: [RolesService],
  exports: [TypeOrmModule, RolesService],
})
export class RolesModule implements OnModuleInit {
  constructor(
    @InjectRepository(Role)
    private readonly rolesRepo: Repository<Role>,
  ) {}

  async onModuleInit() {
    for (const role of DEFAULT_ROLES) {
      const exists = await this.rolesRepo.findOne({
        where: { name: role.name },
      });
      if (!exists) {
        await this.rolesRepo.save(this.rolesRepo.create(role));
        console.log(`Seeded role: ${role.name}`);
      }
    }
  }
}