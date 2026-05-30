import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from "@nestjs/common";
import { VehiclesService } from "./vehicles.service";
import { CreateVehicleDto } from "../dto/create-vehicle.dto";
import { JwtAuthGuard } from "../../auth/guards/jwt-auth.guard";
import { RolesGuard } from "../../auth/guards/roles.guard";
import { Roles } from "../../auth/decorators/roles.decorator";

@Controller("vehicles")
export class VehiclesController {
  constructor(private readonly vehiclesService: VehiclesService) {}

  // Public: anyone can list vehicles
  @Get()
  findAll(
    @Query("category") category?: string,
    @Query("search") search?: string,
  ) {
    return this.vehiclesService.findAll({ category, search, published: true });
  }

  // Public: anyone can view a vehicle
  @Get(":slug")
  findOne(@Param("slug") slug: string) {
    return this.vehiclesService.findBySlug(slug);
  }

  // Admin only: create, update, delete
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("Super Admin", "Admin")
  @Post()
  create(@Body() dto: CreateVehicleDto) {
    return this.vehiclesService.create(dto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("Super Admin", "Admin")
  @Patch(":slug")
  update(@Param("slug") slug: string, @Body() dto: Partial<CreateVehicleDto>) {
    return this.vehiclesService.update(slug, dto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("Super Admin", "Admin")
  @Delete(":slug")
  remove(@Param("slug") slug: string) {
    return this.vehiclesService.remove(slug);
  }
}