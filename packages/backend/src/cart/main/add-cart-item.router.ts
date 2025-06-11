import { Express, Request, Response } from "express";
import { addCartItemController } from "./add-cart-item.factory";

export const addCartItemRouter = (app: Express) => {
  
  // Define the route for listing all clients
  app.post('/cart-item', async (req: Request, res: Response) => {
    const response = await addCartItemController.handler(req);
    res.status(response.statusCode).json(response.body);
  });
}