import { Product } from "generated/prisma";
import { ProductRepository } from "../../domain/protocols/product-repository";

export class MemoryProductsRepository implements ProductRepository {
  
  product: Product[];

  constructor(product: Product[] = []) {
    this.product = product;
  }

  async findAll(): Promise<Product[]> {
    return this.product;
  }
}