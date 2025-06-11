import { Client } from "../../../client/domain/entities/client";
import { Cart, CartItem } from "../../domain/entities/cart";
import { AddItemsToCartUseCase } from "../../domain/use-cases/add-items";
import { CartRepository } from "../../../cart/domain/protocols/cart-repository";

export class AddCartItemService implements AddItemsToCartUseCase {
  
  constructor(private readonly cartRepository: CartRepository) {};

  async add(cartId: string, items: CartItem[], client:Client): Promise<Cart> {
    const cart = new Cart(cartId, items, client);
    await this.cartRepository.addItemsToCart(cart);
    return cart;
  }
}