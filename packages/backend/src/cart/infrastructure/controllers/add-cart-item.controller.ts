import { HttpRequest, HttpResponse } from "src/presentation/http";
import { Controller } from "../../../presentation/controller";
import { AddItemsToCartUseCase } from "../../../cart/domain/use-cases/add-items";
import { randomUUID } from "crypto";

export class AddCartItemController implements Controller {
  
  constructor(private readonly addItemsToCartUseCase: AddItemsToCartUseCase) {}
  async handler(request?: HttpRequest): Promise<HttpResponse> {
    try {
      console.log("AddCartItemController handler called with request:", request?.body);
      
      // improvement point: validate request using zod or another validator
      const { items, client } = request?.body || {};
      let cartId = request?.body.id;

      if (!cartId) {
        cartId = randomUUID();
      }

      if (!items || !client) {
        console.error("Missing required fields in request body:", request?.body);
        return {
          statusCode: 400,
          body: {
            error: "Bad Request",
            message: "Missing required fields: cartId, items, or client"
          }
        };
      }

      const cart = await this.addItemsToCartUseCase.add(cartId, items, client);

      return {
        statusCode: 200,
        body: cart
      };
    } catch (error) {
      console.error("Error in AddCartItemController:", error);
      return {
        statusCode: 500,
        body: {
          error: "Internal Server Error",
          message: error instanceof Error ? error.message : "An unexpected error occurred"
        }
      };      
    }
  }
}