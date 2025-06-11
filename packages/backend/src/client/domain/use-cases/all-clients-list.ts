import { Client } from "../entities/client";

export interface AllClientsList {
  listAll(): Promise<Client[]>;
}