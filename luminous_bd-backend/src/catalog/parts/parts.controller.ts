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
import { PartsService } from "./parts.service";
import { CreatePartCategoryDto } from "../dto/create-part-category.dto";
import { CreateProductDto } from "../dto/create-product.dto";
import { JwtAuthGuard } from "../../auth/guards/jwt-auth.guard";
import { RolesGuard } from "../../auth/guards/roles.guard";
import { Roles } from "../../auth/decorators/roles.decorator";

// Part categories
@Controller("parts/categories")
export class PartCategoriesController {
  constructor(private readonly partsService: PartsService) {}

  @Get()
  findAll() {
    return this.partsService.findAllCategories();
  }

  @Get(":slug")
  findOne(@Param("slug") slug: string) {
    return this.partsService.findCategoryBySlug(slug);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("Super Admin", "Admin")
  @Post()
  create(@Body() dto: CreatePartCategoryDto) {
    return this.partsService.createCategory(dto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("Super Admin", "Admin")
  @Patch(":slug")
  update(@Param("slug") slug: string, @Body() dto: Partial<CreatePartCategoryDto>) {
    return this.partsService.updateCategory(slug, dto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("Super Admin", "Admin")
  @Delete(":slug")
  remove(@Param("slug") slug: string) {
    return this.partsService.removeCategory(slug);
  }
}

// Products
@Controller("parts/products")
export class ProductsController {
  constructor(private readonly partsService: PartsService) {}

  @Get()
  findAll(
    @Query("category") category?: string,
    @Query("search") search?: string,
  ) {
    return this.partsService.findAllProducts({ category, search });
  }

  @Get(":slug")
  findOne(@Param("slug") slug: string) {
    return this.partsService.findProductBySlug(slug);
  }

  @Get(":slug/related")
  findRelated(
    @Param("slug") slug: string,
    @Query("category") category: string,
  ) {
    return this.partsService.findRelatedProducts(category, slug);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("Super Admin", "Admin")
  @Post()
  create(@Body() dto: CreateProductDto) {
    return this.partsService.createProduct(dto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("Super Admin", "Admin")
  @Patch(":slug")
  update(@Param("slug") slug: string, @Body() dto: Partial<CreateProductDto>) {
    return this.partsService.updateProduct(slug, dto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("Super Admin", "Admin")
  @Delete(":slug")
  remove(@Param("slug") slug: string) {
    return this.partsService.removeProduct(slug);
  }
}