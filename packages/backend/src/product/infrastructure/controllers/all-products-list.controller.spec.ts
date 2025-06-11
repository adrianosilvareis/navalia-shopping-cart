import { AllProductsListController } from "./all-products-list.controller";

describe("AllProductsListController", () => {
  it("should return a list of products", async () => {
    // given
    const mockAllProductsListUseCase = {
      listAll: jest.fn().mockResolvedValue([
        { id: 1, name: "Product A", price: 100 },
        { id: 2, name: "Product B", price: 200 },
      ]),
    };

    const controller = new AllProductsListController(mockAllProductsListUseCase);

    // when
    const response = await controller.handler();

    // then
    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual([
      { id: 1, name: "Product A", price: 100 },
      { id: 2, name: "Product B", price: 200 },
    ]);
  });

  it("should handle errors gracefully", async () => {
    // given
    const mockAllProductsListUseCase = {
      listAll: jest.fn().mockRejectedValue(new Error("Internal Server Error")),
    };

    const controller = new AllProductsListController(mockAllProductsListUseCase);

    // when
    const response = await controller.handler();

    // then
    expect(response.statusCode).toBe(500);
    expect(response.body).toEqual({ error: "Internal Server Error" });
  });
});