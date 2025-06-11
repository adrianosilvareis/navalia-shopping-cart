import { AllClientsListController } from "./all-clients-list.controller";

describe("AllClientsListController", () => {
  it("should return a list of clients", async () => {
    // given
    const mockAllClientsListUseCase = {
      listAll: jest.fn().mockResolvedValue([
        { id: 1, name: "Client A" },
        { id: 2, name: "Client B" },
      ]),
    };

    const controller = new AllClientsListController(mockAllClientsListUseCase);

    // when
    const response = await controller.handler();

    // then
    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual([
      { id: 1, name: "Client A" },
      { id: 2, name: "Client B" },
    ]);
  });

  it("should handle errors gracefully", async () => {
    // given
    const mockAllClientsListUseCase = {
      listAll: jest.fn().mockRejectedValue(new Error("Internal Server Error")),
    };

    const controller = new AllClientsListController(mockAllClientsListUseCase);

    // when
    const response = await controller.handler();

    // then
    expect(response.statusCode).toBe(500);
    expect(response.body).toEqual({ error: "Internal Server Error" });
  });
});