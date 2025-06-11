import { Express } from 'express';
import { addCartItemRouter } from './main/add-cart-item.router';

export function setupCartRoutes(app: Express) {
  addCartItemRouter(app);
  console.log('Cart module routes have been set up.');
}