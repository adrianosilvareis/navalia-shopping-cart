import { Product } from "generated/prisma";

export interface ProductRepository {
  findAll(): Promise<Product[]>;
}