import { PostgresCartRepository } from './postgres-carts.repository';
import { PrismaClient } from '../../../../generated/prisma';
import { Cart, CartItem } from '../../../cart/domain/entities/cart';
import { Client } from '../../../client/domain/entities/client';

jest.mock('../../../../generated/prisma');

describe('PostgresCartRepository', () => {
  let prisma: jest.Mocked<PrismaClient>;
  let repository: PostgresCartRepository;

  beforeEach(() => {
    prisma = {
      orderItem: { deleteMany: jest.fn() },
      order: {
        delete: jest.fn(),
        upsert: jest.fn()
      }
    } as any;
    repository = new PostgresCartRepository(prisma);
  });

  it('should delete order if cart is empty', async () => {
    const client = new Client('1', 'Test', 'test@email.com', 'COMMON' as any);
    const cart = new Cart('cart1', [], client);
    await repository.addItemsToCart(cart);
    expect(prisma.order.delete).toHaveBeenCalledWith({ where: { id: 'cart1' } });
    expect(prisma.order.upsert).not.toHaveBeenCalled();
  });

  it('should upsert order and items if cart is not empty', async () => {
    const client = new Client('1', 'Test', 'test@email.com', 'COMMON' as any);
    const items: CartItem[] = [
      { productId: 'p1', quantity: 2, price: 10 },
      { productId: 'p2', quantity: 1, price: 20 }
    ];
    const cart = new Cart('cart1', items, client);
    await repository.addItemsToCart(cart);
    expect(prisma.orderItem.deleteMany).toHaveBeenCalledWith({ where: { orderId: 'cart1' } });
    expect(prisma.order.upsert).toHaveBeenCalledWith(expect.objectContaining({
      where: { id: 'cart1' },
      create: expect.objectContaining({
        id: 'cart1',
        clientId: '1',
        OrderItem: { create: expect.any(Array) }
      }),
      update: expect.objectContaining({
        price: expect.any(Number),
        OrderItem: expect.objectContaining({ create: expect.any(Array) })
      })
    }));
  });
});
