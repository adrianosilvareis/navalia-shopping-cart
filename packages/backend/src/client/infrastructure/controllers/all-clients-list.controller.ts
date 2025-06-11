import { HttpRequest, HttpResponse } from "../../../presentation/http";
import { Controller } from "../../../presentation/controller";
import { AllClientsList } from "../../domain/use-cases/all-clients-list";

export class AllClientsListController implements Controller {
  constructor(private readonly allClientsListUseCase: AllClientsList) {}

  async handler(_request?: HttpRequest): Promise<HttpResponse> {
    try {
      console.log("AllClientsListController handler called");
      const clients = await this.allClientsListUseCase.listAll();

      // Improvement point: create a class to format the response
      return {
        statusCode: 200,
        body: clients
      };
    } catch (error) {
      console.error("Error in AllClientsListController:", error);
      return {
        statusCode: 500,
        body: { error: "Internal Server Error" }
      };
    }
  }
}
