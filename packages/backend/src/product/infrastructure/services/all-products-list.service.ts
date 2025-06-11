import { Product } from "../../domain/entities/product";
import { Product as ProductPrisma } from "generated/prisma";
import { AllProductsList } from "../../domain/use-cases/all-product-list";
import { ProductRepository } from "../../domain/protocols/product-repository";

export class AllProductsListServices implements AllProductsList {
  constructor(private readonly productRepository: ProductRepository) {}
  
  async listAll(): Promise<Product[]> {
    const allProducts = await this.productRepository.findAll();
    return allProducts.map(this.mapToProduct);
  }

  private mapToProduct(product: ProductPrisma): Product {
    return new Product(
      product.id,
      product.name,
      product.price
    );
  }
}