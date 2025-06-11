import { Client } from "./client";
import { Product } from "./product";

export type CartItem = {
  productId: string;
  product: Product;
  quantity: number;
  price: number;
};

export interface Cart {
  id?: string;
  items: CartItem[];
  client: Client;
  total?: number;
  count?: number;
  discount?: number;
  totalWithDiscount?: number;
}