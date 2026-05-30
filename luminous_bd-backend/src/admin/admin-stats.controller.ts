import { Controller, Get, UseGuards } from "@nestjs/common";
import { AdminStatsService } from "./admin-stats.service";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { RolesGuard } from "../auth/guards/roles.guard";
import { Roles } from "../auth/decorators/roles.decorator";

@Controller("admin")
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles("Super Admin", "Admin")
export class AdminStatsController {
  constructor(private readonly statsService: AdminStatsService) {}

  @Get("stats")
  getStats() {
    return this.statsService.getStats();
  }
}