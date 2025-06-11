import { Product as ProductPrisma } from "generated/prisma";
import { MemoryProductsRepository } from "../repository/memory-products.repository";
import { AllProductsListServices } from "./all-products-list.service";
import { Product } from "../../domain/entities/product";

describe('AllProductsListService', () => {
  let allProductsListServices: AllProductsListServices;
  let productsRepository: MemoryProductsRepository;

  it('should return all products', async () => {
    // given 
    const products = [
      { id: '1', name: 'Product 1', price: 100 } as ProductPrisma,
      { id: '2', name: 'Product 2', price: 200 } as ProductPrisma,
    ] as ProductPrisma[];

    productsRepository = new MemoryProductsRepository(products);
    allProductsListServices = new AllProductsListServices(productsRepository);

    // when
    const result = await allProductsListServices.listAll();

    // then
    expect(result).toBeInstanceOf(Array<Product>)
  });
});