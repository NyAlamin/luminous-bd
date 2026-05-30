import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Vehicle } from "../catalog/vehicles/vehicle.entity";
import { Product } from "../catalog/parts/product.entity";
import { Order } from "../orders/order.entity";
import { User } from "../users/user.entity";
import { Inquiry } from "../inquiries/inquiry.entity";

@Injectable()
export class AdminStatsService {
  constructor(
    @InjectRepository(Vehicle)
    private readonly vehicleRepo: Repository<Vehicle>,
    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>,
    @InjectRepository(Order)
    private readonly orderRepo: Repository<Order>,
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
    @InjectRepository(Inquiry)
    private readonly inquiryRepo: Repository<Inquiry>,
  ) {}

  async getStats() {
    const totalVehicles = await this.vehicleRepo.count();
    const totalProducts = await this.productRepo.count();
    const totalOrders = await this.orderRepo.count();
    const totalUsers = await this.userRepo.count();

    // Count by order status
    const pendingOrders = await this.orderRepo.count({ where: { status: "pending" } });
    const processingOrders = await this.orderRepo.count({ where: { status: "processing" } });
    const completedOrders = await this.orderRepo.count({ where: { status: "completed" } });

    // New (unread) inquiries
    const newInquiries = await this.inquiryRepo.count({ where: { status: "new" } });
    const totalInquiries = await this.inquiryRepo.count();

    // Total revenue from non-cancelled orders
    const revenueResult = await this.orderRepo
      .createQueryBuilder("order")
      .select("SUM(order.totalAmount)", "revenue")
      .where("order.status != :status", { status: "cancelled" })
      .getRawOne();
    const totalRevenue = Number(revenueResult?.revenue ?? 0);

    // Recent orders (last 5)
    const recentOrders = await this.orderRepo.find({
      order: { createdAt: "DESC" },
      take: 5,
    });

    // Recent inquiries (last 5)
    const recentInquiries = await this.inquiryRepo.find({
      order: { createdAt: "DESC" },
      take: 5,
    });

    // Top vehicles by name (from completed orders)
    const topVehicles = await this.orderRepo
      .createQueryBuilder("order")
      .innerJoin("order.items", "item")
      .select("item.itemName", "name")
      .addSelect("item.itemType", "type")
      .addSelect("COUNT(*)", "orderCount")
      .addSelect("SUM(item.quantity)", "totalQuantity")
      .where("order.status != :status", { status: "cancelled" })
      .andWhere("item.itemType = :type", { type: "vehicle" })
      .groupBy("item.itemName")
      .addGroupBy("item.itemType")
      .orderBy('"totalQuantity"', "DESC")
      .limit(5)
      .getRawMany();

    return {
      totalVehicles,
      totalProducts,
      totalOrders,
      totalUsers,
      totalRevenue,
      totalInquiries,
      newInquiries,
      pendingOrders,
      processingOrders,
      completedOrders,
      recentOrders,
      recentInquiries,
      topVehicles,
    };
  }
}