import { HttpRequest, HttpResponse } from "src/presentation/http";
import { Controller } from "../../../presentation/controller";
import { AllClientsList } from "../../domain/use-cases/all-clients-list";

export class AllClientsListController implements Controller {
  constructor(private readonly allClientsListUseCase: AllClientsList) {}

  async handler(_request?: HttpRequest): Promise<HttpResponse> {
    try {
      const clients = await this.allClientsListUseCase.listAll();
      
      // Improvement point: create a class to format the response
      return {
        statusCode: 200,
        body: clients,
      };
    } catch (error) {
      return {
        statusCode: 500,
        body: { error: "Internal Server Error" },
      };
    }
  }
}