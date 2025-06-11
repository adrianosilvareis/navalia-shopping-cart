import { PrismaClient } from "generated/prisma";
import { CartRepository } from "../../domain/protocols/cart-repository";
import { Cart } from "../../../cart/domain/entities/cart";

export class PostgresCartRepository implements CartRepository {
  constructor(private readonly prisma: PrismaClient) {}
  
  async addItemsToCart(cart: Cart): Promise<void> {
    await this.prisma.orderItem.deleteMany({
      where: {
        orderId: cart.id
      }
    });

    if (cart.items.length === 0) {
      this.prisma.order.delete({
        where: { id: cart.id }
      });
      return;
    }

    await this.prisma.order.upsert({
      where: { id: cart.id },
      create: {
        id: cart.id,
        price: cart.total,
        clientId: cart.client.id,
        discount: cart.discount,
        OrderItem: {
          create: cart.items.map(item => ({
            quantity: item.quantity,
            productId: item.productId,
            price: item.price
          }))
        }
      },
      update: {
        price: cart.total,
        discount: cart.discount,
        OrderItem: {
          deleteMany: {
          },
          create: cart.items.map(item => ({
            quantity: item.quantity,
            productId: item.productId,
            price: item.price
          }))
        }
      }
    });
  }
}