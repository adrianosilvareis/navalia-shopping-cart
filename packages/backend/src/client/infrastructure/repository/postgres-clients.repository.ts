import { Client, PrismaClient } from "generated/prisma";
import { ClientRepository } from "../../domain/protocols/client-repository";

export class PostgresClientsRepository implements ClientRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async findAll(): Promise<Client[]> {
    // improvement point: return an Either<Client[], Error> thus avoiding the use of try/catch in the controller
    return this.prisma.client.findMany();
  }
}