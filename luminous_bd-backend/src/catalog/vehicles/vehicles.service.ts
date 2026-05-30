import {
  Injectable,
  NotFoundException,
  ConflictException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository, Like } from "typeorm";
import { Vehicle } from "./vehicle.entity";
import { CreateVehicleDto } from "../dto/create-vehicle.dto";

@Injectable()
export class VehiclesService {
  constructor(
    @InjectRepository(Vehicle)
    private readonly repo: Repository<Vehicle>,
  ) {}

  findAll(query: { category?: string; search?: string; published?: boolean }) {
    const where: any = {};
    if (query.published !== undefined) where.isPublished = query.published;
    if (query.category) where.category = query.category;
    if (query.search) where.name = Like(`%${query.search}%`);
    return this.repo.find({ where, order: { createdAt: "DESC" } });
  }

  async findBySlug(slug: string) {
    const vehicle = await this.repo.findOne({ where: { slug } });
    if (!vehicle) throw new NotFoundException("Vehicle not found");
    return vehicle;
  }

  async create(dto: CreateVehicleDto) {
    const exists = await this.repo.findOne({ where: { slug: dto.slug } });
    if (exists) throw new ConflictException("A vehicle with this slug already exists");
    const vehicle = this.repo.create(dto);
    return this.repo.save(vehicle);
  }

  async update(slug: string, dto: Partial<CreateVehicleDto>) {
    const vehicle = await this.findBySlug(slug);
    Object.assign(vehicle, dto);
    return this.repo.save(vehicle);
  }

  async remove(slug: string) {
    const vehicle = await this.findBySlug(slug);
    await this.repo.remove(vehicle);
    return { message: "Vehicle deleted successfully" };
  }
}