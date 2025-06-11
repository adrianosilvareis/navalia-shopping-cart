import { Client } from "../../domain/entities/client";
import { Client as prismaClient } from "generated/prisma";
import { AllClientsList } from "../../domain/use-cases/all-clients-list";
import { ClientRepository } from "../../domain/protocols/client-repository";
import { ClientType } from "../../domain/entities/client-type";

export class AllClientsListServices implements AllClientsList {
  constructor(private readonly clientRepository: ClientRepository) {}
  
  async listAll(): Promise<Client[]> {
    const allClients = await this.clientRepository.findAll();
    return allClients.map(this.mapToClient);
  }

  private mapToClient(client: prismaClient): Client {
    return new Client(
      client.id,
      client.name,
      client.email,
      client.type as ClientType,
    );
  }
}