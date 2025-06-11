import { Client } from "generated/prisma";
import { ClientRepository } from "../../domain/protocols/client-repository";

export class MemoryClientsRepository implements ClientRepository {
  
  client: Client[];

  constructor(client: Client[] = []) {
    this.client = client;
  }

  async findAll(): Promise<Client[]> {
    return this.client;
  }
}