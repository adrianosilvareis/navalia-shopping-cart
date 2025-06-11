import { AllClientsListController } from "../infrastructure/controllers/all-clients-list.controller";
import { PostgresClientsRepository } from "../infrastructure/repository/postgres-clients.repository";
import { AllClientsListServices } from "../infrastructure/services/all-clients-list.services";
import { databaseClient } from "../../config/database";

const repository = new PostgresClientsRepository(databaseClient);
const service = new AllClientsListServices(repository)
export const allClientsListController = new AllClientsListController(service);