import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from "@nestjs/common";
import { InquiriesService } from "./inquiries.service";
import { CreateInquiryDto } from "./dto/create-inquiry.dto";
import { UpdateInquiryDto } from "./dto/update-inquiry.dto";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { RolesGuard } from "../auth/guards/roles.guard";
import { Roles } from "../auth/decorators/roles.decorator";

@Controller("inquiries")
export class InquiriesController {
  constructor(private readonly inquiriesService: InquiriesService) {}

  // Public: no auth needed to submit a message
  @Post()
  create(@Body() dto: CreateInquiryDto) {
    return this.inquiriesService.create(dto);
  }

  // Admin only from here down
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("Super Admin", "Admin", "Moderator")
  @Get()
  findAll() {
    return this.inquiriesService.findAll();
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("Super Admin", "Admin", "Moderator")
  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.inquiriesService.findOne(id);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("Super Admin", "Admin", "Moderator")
  @Patch(":id")
  update(@Param("id") id: string, @Body() dto: UpdateInquiryDto) {
    return this.inquiriesService.update(id, dto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("Super Admin", "Admin")
  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.inquiriesService.remove(id);
  }
}