import { Cart } from "../entities/cart";

export interface CartRepository {
  addItemsToCart(cart: Cart): Promise<void>;
}