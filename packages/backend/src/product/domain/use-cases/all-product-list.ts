import { Product } from "../entities/product";

export interface AllProductsList {
  listAll(): Promise<Product[]>;
}