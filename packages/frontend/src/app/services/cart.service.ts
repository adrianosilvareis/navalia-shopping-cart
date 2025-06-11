import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Cart } from '../interfaces/cart';
import { Product } from '../interfaces/product';
import { Client } from '../interfaces/client';
import { Observable, BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private apiUrl = 'http://localhost:3000/cart-item';

  private cart!: Cart;

  private cartSubject = new BehaviorSubject<Cart | null>(null);
  cart$: Observable<Cart | null> = this.cartSubject.asObservable();

  constructor(private http: HttpClient) { }
  
  selectClient(client: Client) {
    this.cart = {
      items: [],
      client: client,
      total: 0,
      count: 0,
      discount: 0,
      totalWithDiscount: 0
    };
    this.cartSubject.next(this.cart);
  }

  addToCart(product: Product, quantity: number = 1) {
    const cartItem = {
      product: product,
      productId: product.id,
      quantity: quantity,
      price: product.price
    };
    if (!this.cart.items) {
      this.cart.items = [];
    }

    const foundItem = this.cart.items.find(item => item.productId === product.id);

    if (foundItem) {
      const newQuantity = foundItem.quantity + quantity;
      if (newQuantity === 0) {
        this.cart.items = this.cart.items.filter(item => item.productId !== product.id);
      } else {
        this.cart.items = this.cart.items.map(item => {
          if (item.productId === product.id) {
            return { ...item, quantity: newQuantity };
          }
          return item;
        });
      }
    } else {
      this.cart.items.push(cartItem);
    }

    this.cartSubject.next(this.cart);

    //improvement point: the cart is sent completely to the backend on each change, it would be interesting to create separate routes for removing and updating
    this.http.post<Cart>(this.apiUrl, this.cart).subscribe(cart => {
      if(cart) {
        this.cart = cart; 
        this.cartSubject.next(cart);
        console.log('Cart updated:', cart);
      }
    })
  }
}
