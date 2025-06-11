import { PrismaClient, ClientType } from '../generated/prisma';

const prisma = new PrismaClient();

async function main() {
  // Only run seed if there are no clients
  const clientCount = await prisma.client.count();
  if (clientCount > 0) {
    console.log('Seed was already executed previously.');
    return;
  }

  // Seed Clients
  await prisma.client.create({
    data: {
      id: 'c07264da-b9ac-4107-8336-919ac3d5fb7b',
      email: 'cliente1@email.com',
      name: 'Cliente Comum',
      type: ClientType.COMMON,
    },
  });
  await prisma.client.create({
    data: {
      id: '387785ae-9a1e-4528-9c4a-77fe2ed7f6c8',
      email: 'cliente2@email.com',
      name: 'Cliente VIP',
      type: ClientType.VIP,
    },
  });

  // Seed Products
  await prisma.product.create({
    data: {
      id: 'e8e84e23-0d1e-4e3c-a319-923c29d7b67a',
      name: 'T-Shirt',
      price: 35.99,
    },
  });
  await prisma.product.create({
    data: {
      id: '75456721-c8ac-4b16-bf93-dcd21b4f5329',
      name: 'Jeans',
      price: 65.50,
    },
  });
  await prisma.product.create({
    data: {
      id: '6ab56d58-413b-4e53-8517-aff0f05c8e6f',
      name: 'Dress',
      price: 80.75,
    },
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
