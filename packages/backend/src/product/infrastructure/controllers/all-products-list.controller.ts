import { HttpRequest, HttpResponse } from "../../../presentation/http";
import { Controller } from "../../../presentation/controller";
import { AllProductsList } from "../../domain/use-cases/all-product-list";

export class AllProductsListController implements Controller {
  constructor(private readonly allProductsListUseCase: AllProductsList) {}

  async handler(_request?: HttpRequest): Promise<HttpResponse> {
    try {
      console.log("AllProductsListController handler called");
      const products = await this.allProductsListUseCase.listAll();
      
      // Improvement point: create a class to format the response
      return {
        statusCode: 200,
        body: products,
      };
    } catch (error) {
      console.error("Error in AllProductsListController:", error);
      return {
        statusCode: 500,
        body: { error: "Internal Server Error" },
      };
    }
  }
}