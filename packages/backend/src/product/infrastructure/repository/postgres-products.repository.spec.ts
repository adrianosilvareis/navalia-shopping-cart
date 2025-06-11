import { mockDeep } from 'jest-mock-extended';
import { PrismaClient, Product } from 'generated/prisma';
import { PostgresProductsRepository } from './postgres-products.repository';

describe('PostgresProductsRepository', () => {
  let prismaMock: jest.Mocked<PrismaClient>;
  let repository: PostgresProductsRepository;

  beforeEach(() => {
    prismaMock = mockDeep<PrismaClient>();
    repository = new PostgresProductsRepository(prismaMock);
  });

  it('should return all products', async () => {
    const products: Product[] = [
      { id: '1', name: 'Product 1', price: 100 } as Product,
      { id: '2', name: 'Product 2', price: 200 } as Product,
    ];
    prismaMock.product.findMany = jest.fn().mockResolvedValue(products);

    const result = await repository.findAll();
    expect(result).toEqual(products);
    expect(prismaMock.product.findMany).toHaveBeenCalled();
  });
});
