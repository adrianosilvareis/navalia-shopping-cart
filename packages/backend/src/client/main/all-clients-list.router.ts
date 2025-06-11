import { Express, Request, Response } from "express";
import { allClientsListController } from "./all-clients-list.factory";

export const allClientListRouter = (app: Express) => {
  
  // Define the route for listing all clients
  app.get('/clients', async (req: Request, res: Response) => {
    const response = await allClientsListController.handler(req);
    res.status(response.statusCode).json(response.body);
  });
}