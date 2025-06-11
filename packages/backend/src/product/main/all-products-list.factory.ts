import { AllProductsListController } from "../infrastructure/controllers/all-products-list.controller";
import { PostgresProductsRepository } from "../infrastructure/repository/postgres-products.repository";
import { AllProductsListServices } from "../infrastructure/services/all-products-list.service";
import { databaseClient } from "../../config/database";

const repository = new PostgresProductsRepository(databaseClient);
const service = new AllProductsListServices(repository)
export const allProductsListController = new AllProductsListController(service);