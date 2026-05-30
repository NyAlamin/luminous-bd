import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from "@nestjs/common";
import { OrdersService } from "./orders.service";
import { CreateOrderDto } from "./dto/create-order.dto";
import { UpdateOrderStatusDto } from "./dto/update-order-status.dto";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { RolesGuard } from "../auth/guards/roles.guard";
import { Roles } from "../auth/decorators/roles.decorator";
import { CurrentUser } from "../auth/decorators/current-user.decorator";
import { User } from "../users/user.entity";

@Controller("orders")
@UseGuards(JwtAuthGuard)
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  // Customer: place an order from current cart
  @Post()
  create(@CurrentUser() user: User, @Body() dto: CreateOrderDto) {
    return this.ordersService.createFromCart(user, dto);
  }

  // Customer: their own order history
  @Get("my")
  getMyOrders(@CurrentUser() user: User) {
    return this.ordersService.getMyOrders(user.id);
  }

  // Customer: one specific order (must be theirs)
  @Get("my/:id")
  getMyOrder(@CurrentUser() user: User, @Param("id") id: string) {
    return this.ordersService.getMyOrder(user.id, id);
  }

  // Customer: cancel their own order
  @Patch("my/:id/cancel")
  cancelOrder(@CurrentUser() user: User, @Param("id") id: string) {
    return this.ordersService.cancelOrder(user.id, id);
  }

  // Admin: all orders
  @UseGuards(RolesGuard)
  @Roles("Super Admin", "Admin")
  @Get()
  getAllOrders() {
    return this.ordersService.getAllOrders();
  }

  // Admin: update order status
  @UseGuards(RolesGuard)
  @Roles("Super Admin", "Admin")
  @Patch(":id/status")
  updateStatus(
    @Param("id") id: string,
    @Body() dto: UpdateOrderStatusDto,
  ) {
    return this.ordersService.updateStatus(id, dto);
  }
}