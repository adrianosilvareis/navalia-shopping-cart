import express, { Application } from 'express';
import cors from 'cors';
import { setupClientRoutes } from "../client";
import { setupProductRoutes } from "../product";
import { setupCartRoutes } from "../cart";

export function createExpressApp(): Application {
  const app = express();

  // Middlewares
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // setup routes
  setupClientRoutes(app);
  setupProductRoutes(app);
  setupCartRoutes(app);

  // Basic health check route
  app.get("/health", (_req, res) => {
    res.status(200).json({ status: "ok" });
  });

  return app;
}
