import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from '../../interfaces/product';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { ProductsService } from '../../services/products.service';

@Component({
  selector: 'app-products-list',
  imports: [CommonModule],
  templateUrl: './products-list.component.html'
})
export class ProductsListComponent {
  products$!: Observable<Product[]>;

  constructor(
    private productService: ProductsService,
    private cartService: CartService
  ) {}

  addToCart(product: Product) {
    this.cartService.addToCart(product);
  }

  ngOnInit() {
    this.products$ = this.productService.getProducts();
  }
}
