import {
  Injectable,
  NotFoundException,
  ConflictException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository, Like } from "typeorm";
import { PartCategory } from "./part-category.entity";
import { Product } from "./product.entity";
import { CreatePartCategoryDto } from "../dto/create-part-category.dto";
import { CreateProductDto } from "../dto/create-product.dto";

@Injectable()
export class PartsService {
  constructor(
    @InjectRepository(PartCategory)
    private readonly categoryRepo: Repository<PartCategory>,
    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>,
  ) {}

  // Categories
  findAllCategories() {
    return this.categoryRepo.find({ order: { name: "ASC" } });
  }

  async findCategoryBySlug(slug: string) {
    const cat = await this.categoryRepo.findOne({ where: { slug } });
    if (!cat) throw new NotFoundException("Category not found");
    return cat;
  }

  async createCategory(dto: CreatePartCategoryDto) {
    const exists = await this.categoryRepo.findOne({ where: { slug: dto.slug } });
    if (exists) throw new ConflictException("Category slug already exists");
    return this.categoryRepo.save(this.categoryRepo.create(dto));
  }

  async updateCategory(slug: string, dto: Partial<CreatePartCategoryDto>) {
    const cat = await this.findCategoryBySlug(slug);
    Object.assign(cat, dto);
    return this.categoryRepo.save(cat);
  }

  async removeCategory(slug: string) {
    const cat = await this.findCategoryBySlug(slug);
    await this.categoryRepo.remove(cat);
    return { message: "Category deleted" };
  }

  // Products
  findAllProducts(query: { category?: string; search?: string }) {
    const where: any = { isPublished: true };
    if (query.category) where.categorySlug = query.category;
    if (query.search) where.name = Like(`%${query.search}%`);
    return this.productRepo.find({ where, order: { createdAt: "DESC" } });
  }

  async findProductBySlug(slug: string) {
    const product = await this.productRepo.findOne({ where: { slug } });
    if (!product) throw new NotFoundException("Product not found");
    return product;
  }

  async findRelatedProducts(categorySlug: string, excludeSlug: string) {
    return this.productRepo.find({
      where: { categorySlug, isPublished: true },
      take: 4,
      order: { createdAt: "DESC" },
    }).then((products) => products.filter((p) => p.slug !== excludeSlug));
  }

  async createProduct(dto: CreateProductDto) {
    const exists = await this.productRepo.findOne({ where: { slug: dto.slug } });
    if (exists) throw new ConflictException("Product slug already exists");
    const category = await this.categoryRepo.findOne({ where: { slug: dto.categorySlug } });
    if (!category) throw new NotFoundException("Category not found");
    const product = this.productRepo.create({ ...dto, categoryId: category.id });
    return this.productRepo.save(product);
  }

  async updateProduct(slug: string, dto: Partial<CreateProductDto>) {
    const product = await this.findProductBySlug(slug);
    Object.assign(product, dto);
    return this.productRepo.save(product);
  }

  async removeProduct(slug: string) {
    const product = await this.findProductBySlug(slug);
    await this.productRepo.remove(product);
    return { message: "Product deleted" };
  }
}