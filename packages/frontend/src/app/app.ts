import { Component } from '@angular/core';
import { NavbarComponent } from './components/navbar/navbar.component';
import { ProductsListComponent } from "./components/products-list/products-list.component";
import { ShoppingCartComponent } from './components/cart/shopping-cart.component';

@Component({
  selector: 'app-root',
  imports: [NavbarComponent, ProductsListComponent, ShoppingCartComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected title = 'frontend';
}
