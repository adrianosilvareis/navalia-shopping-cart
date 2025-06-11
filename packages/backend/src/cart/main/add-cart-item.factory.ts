import { databaseClient } from "../../config/database";
import { AddCartItemController } from "../infrastructure/controllers/add-cart-item.controller";
import { PostgresCartRepository } from "../infrastructure/repositories/postgres-carts.repository";
import { AddCartItemService } from "../infrastructure/services/add-cart-item.service";

const repository = new PostgresCartRepository(databaseClient);
const service = new AddCartItemService(repository);
export const addCartItemController = new AddCartItemController(service)