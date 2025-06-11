import { Express, Request, Response } from "express";
import { allProductsListController } from "./all-products-list.factory";

export const allProductListRouter = (app: Express) => {
  
  // Define the route for listing all products
  app.get('/products', async (req: Request, res: Response) => {
    const response = await allProductsListController.handler(req);
    res.status(response.statusCode).json(response.body);
  });
}