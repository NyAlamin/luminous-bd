import { Module, OnModuleInit } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { InjectDataSource } from "@nestjs/typeorm";
import { DataSource } from "typeorm";
import { Vehicle } from "./vehicles/vehicle.entity";
import { PartCategory } from "./parts/part-category.entity";
import { Product } from "./parts/product.entity";
import { VehiclesController } from "./vehicles/vehicles.controller";
import { VehiclesService } from "./vehicles/vehicles.service";
import { PartCategoriesController, ProductsController } from "./parts/parts.controller";
import { PartsService } from "./parts/parts.service";
import { seedCatalog } from "./catalog.seed";

@Module({
  imports: [TypeOrmModule.forFeature([Vehicle, PartCategory, Product])],
  controllers: [VehiclesController, PartCategoriesController, ProductsController],
  providers: [VehiclesService, PartsService],
  exports: [VehiclesService, PartsService],
})
export class CatalogModule implements OnModuleInit {
  constructor(@InjectDataSource() private readonly dataSource: DataSource) {}

  async onModuleInit() {
    await seedCatalog(this.dataSource);
  }
}