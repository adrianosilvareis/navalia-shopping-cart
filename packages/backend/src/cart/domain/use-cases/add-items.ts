import { Client } from "../../../client/domain/entities/client";
import { Cart, CartItem } from "../entities/cart";

export interface AddItemsToCartUseCase {
  add(cartId: string, items: CartItem[], client: Client): Promise<Cart>;
}