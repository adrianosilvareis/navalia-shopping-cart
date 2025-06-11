import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { CommonModule } from '@angular/common';
import { Product } from '../../interfaces/product';
import { Cart } from '../../interfaces/cart';
import { ClientType } from '../../interfaces/client';

@Component({
  selector: 'app-cart',
  imports: [CommonModule],
  templateUrl: './shopping-cart.component.html',
  styleUrl: './shopping-cart.component.scss'
})
export class ShoppingCartComponent {  
  cart: Cart = { items: [], total: 0, client: { id: '', name: '', email: '', type: ClientType.COMMON } };

  constructor(private cartService: CartService, private cdr: ChangeDetectorRef) {
    this.cartService.cart$.subscribe(cart => {
      if(cart) {
        this.cart = cart;
        this.cdr.detectChanges();
      }
    });
  }

  removeItem(product: Product): void {
    this.cartService.addToCart(product, -1);
  }
  
  addItem(product: Product): void {
    this.cartService.addToCart(product, 1);
  }
}
