import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Order, OrderStatus } from "./order.entity";
import { OrderItem } from "./order-item.entity";
import { CreateOrderDto } from "./dto/create-order.dto";
import { UpdateOrderStatusDto } from "./dto/update-order-status.dto";
import { CartService } from "../cart/cart.service";
import { User } from "../users/user.entity";

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepo: Repository<Order>,
    @InjectRepository(OrderItem)
    private readonly itemRepo: Repository<OrderItem>,
    private readonly cartService: CartService,
  ) {}

  // Generates a readable order number like ORD-2024-00042
  private async generateOrderNumber(): Promise<string> {
    const count = await this.orderRepo.count();
    const year = new Date().getFullYear();
    const number = String(count + 1).padStart(5, "0");
    return `ORD-${year}-${number}`;
  }

  async createFromCart(user: User, dto: CreateOrderDto): Promise<Order> {
    const cart = await this.cartService.getCart(user.id);

    if (!cart.items || cart.items.length === 0) {
      throw new BadRequestException(
        "Your cart is empty. Add items before placing an order.",
      );
    }

    const orderNumber = await this.generateOrderNumber();

    const total = cart.items.reduce(
      (sum: number, item: any) =>
        sum + Number(item.unitPrice) * item.quantity,
      0,
    );

    const order = this.orderRepo.create({
      orderNumber,
      userId: user.id,
      customerName: user.fullName,
      customerEmail: user.email,
      customerPhone: user.phone ?? null,
      deliveryAddress: dto.deliveryAddress ?? null,
      notes: dto.notes ?? null,
      status: "pending",
      totalAmount: total,
    });

    const saved = await this.orderRepo.save(order);

    // Copy cart items into order items
    const orderItems = cart.items.map((cartItem: any) =>
      this.itemRepo.create({
        orderId: saved.id,
        itemType: cartItem.itemType,
        itemId: cartItem.itemId,
        itemSlug: cartItem.itemSlug,
        itemName: cartItem.itemName,
        unitPrice: Number(cartItem.unitPrice),
        itemImage: cartItem.itemImage,
        quantity: cartItem.quantity,
        subtotal: Number(cartItem.unitPrice) * cartItem.quantity,
      }),
    );

    await this.itemRepo.save(orderItems);

    // Clear the cart after placing the order
    await this.cartService.clearCart(user.id);

    return this.findById(saved.id);
  }

  // Customer: their own orders only
  getMyOrders(userId: string): Promise<Order[]> {
    return this.orderRepo.find({
      where: { userId },
      order: { createdAt: "DESC" },
    });
  }

  async getMyOrder(userId: string, orderId: string): Promise<Order> {
    const order = await this.orderRepo.findOne({
      where: { id: orderId, userId },
    });
    if (!order) throw new NotFoundException("Order not found");
    return order;
  }

  // Admin: all orders
  getAllOrders(): Promise<Order[]> {
    return this.orderRepo.find({ order: { createdAt: "DESC" } });
  }

  async findById(id: string): Promise<Order> {
    const order = await this.orderRepo.findOne({ where: { id } });
    if (!order) throw new NotFoundException("Order not found");
    return order;
  }

  async updateStatus(
    orderId: string,
    dto: UpdateOrderStatusDto,
  ): Promise<Order> {
    const order = await this.findById(orderId);
    order.status = dto.status;
    return this.orderRepo.save(order);
  }

  async cancelOrder(userId: string, orderId: string): Promise<Order> {
    const order = await this.getMyOrder(userId, orderId);
    if (order.status === "completed") {
      throw new BadRequestException("Completed orders cannot be cancelled");
    }
    order.status = "cancelled";
    return this.orderRepo.save(order);
  }
}