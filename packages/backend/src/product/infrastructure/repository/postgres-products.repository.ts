import { PrismaClient, Product } from "generated/prisma";
import { ProductRepository } from "../../domain/protocols/product-repository";

export class PostgresProductsRepository implements ProductRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async findAll(): Promise<Product[]> {
    // improvement point: return an Either<Product[], Error> thus avoiding the use of try/catch in the controller
    return this.prisma.product.findMany();
  }
}