import { Client } from "generated/prisma";

export interface ClientRepository {
  findAll(): Promise<Client[]>;
}