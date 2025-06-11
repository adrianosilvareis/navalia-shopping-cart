import { Client as ClientPrisma } from "generated/prisma";
import { MemoryClientsRepository } from "../repository/memory-clients.repository";
import { AllClientsListServices } from "./all-clients-list.services";
import { Client } from "../../domain/entities/client";

describe('AllClientsListServices', () => {
  let allClientsListServices: AllClientsListServices;
  let clientsRepository: MemoryClientsRepository;

  it('should return all clients', async () => {
    // given 
    const clients = [
      { id: '1', name: 'Client 1', email: 'client1@email.com', type: 'COMMON' },
      { id: '2', name: 'Client 2', email: 'client2@email.com', type: 'VIP' }
    ] as ClientPrisma[];

    clientsRepository = new MemoryClientsRepository(clients);
    allClientsListServices = new AllClientsListServices(clientsRepository);

    // when
    const result = await allClientsListServices.listAll();

    // then
    expect(result).toBeInstanceOf(Array<Client>)
  });
});