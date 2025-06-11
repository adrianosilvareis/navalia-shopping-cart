import { Express } from 'express';
import { allProductListRouter } from './main/all-products-list.router';

export function setupProductRoutes(app: Express) {
  allProductListRouter(app);
  console.log('Product module routes have been set up.');
}