import { mockDeep } from 'jest-mock-extended';
import { PrismaClient, Client } from 'generated/prisma';
import { PostgresClientsRepository } from './postgres-clients.repository';

describe('PostgresClientsRepository', () => {
  let prismaMock: jest.Mocked<PrismaClient>;
  let repository: PostgresClientsRepository;

  beforeEach(() => {
    prismaMock = mockDeep<PrismaClient>();
    repository = new PostgresClientsRepository(prismaMock);
  });

  it('should return all clients', async () => {
    const clients: Client[] = [
      { id: '1', name: 'Client 1', email: 'client1@email.com', type: 'COMMON' } as Client,
      { id: '2', name: 'Client 2', email: 'client2@email.com', type: 'VIP' } as Client,
    ];
    prismaMock.client.findMany = jest.fn().mockResolvedValue(clients);

    const result = await repository.findAll();
    expect(result).toEqual(clients);
    expect(prismaMock.client.findMany).toHaveBeenCalled();
  });
});
