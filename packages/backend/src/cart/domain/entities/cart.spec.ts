import { ClientType } from "../../../client/domain/entities/client-type";
import { Client } from "../../../client/domain/entities/client";
import { Cart } from "./cart";

describe('Cart Entity', () => {
  it("should calculate total price correctly for common client with 3 itens", () => {
    const cart = new Cart(
      "id",
      [{ productId: "T-Shirt", quantity: 3, price: 35.99 }],
      new Client("ID", "client 1", "client1@email.com", ClientType.COMMON)
    );
    expect(cart.totalWithDiscount).toBe(71.98);
    expect(cart.total).toBe(107.97);
    expect(cart.count).toBe(3);
  });

  it("shoudl calculate total price correctly for common client with 4 itens", () => {
    const cart = new Cart(
      "id",
      [
        { productId: "T-Shirt", quantity: 2, price: 35.99 },
        { productId: "Jeans", quantity: 2, price: 65.5 }
      ],
      new Client("ID", "client 1", "client1@email.com", ClientType.COMMON)
    );
    expect(cart.totalWithDiscount).toBe(166.99);
    expect(cart.total).toBe(202.98);
    expect(cart.count).toBe(4);
  });

  it("should calculate total price correctly for VIP client with 3 itens", () => {
    const cart = new Cart(
      "id",
      [{ productId: "Dress", quantity: 3, price: 80.75 }],
      new Client("ID", "client 1", "client1@email.com", ClientType.VIP)
    );

    expect(cart.totalWithDiscount).toBe(161.5);
    expect(cart.total).toBe(242.25);
    expect(cart.count).toBe(3);
  });

  it("should calculate total price correctly for VIP client with 4 itens", () => {
    const cart = new Cart(
      "id",
      [
        { productId: "Dress", quantity: 2, price: 80.75 },
        { productId: "Jeans", quantity: 2, price: 65.5 }
      ],
      new Client("ID", "client 1", "client1@email.com", ClientType.VIP)
    );

    expect(cart.totalWithDiscount).toBe(227.0);
    expect(cart.total).toBe(292.5);
    expect(cart.count).toBe(4);
  });

  it("should calculate total price correctly for VIP client with 5 itens", () => {
    const cart = new Cart(
      "id",
      [
        { productId: "T-Shirt", quantity: 4, price: 35.99 },
        { productId: "Jeans", quantity: 1, price: 65.5 }
      ],
      new Client("ID", "client 1", "client1@email.com", ClientType.VIP)
    );

    expect(cart.totalWithDiscount).toBe(173.47);
    expect(cart.total).toBe(209.46);
    expect(cart.count).toBe(5);
  });

  it("should calculate total price correctly for VIP client and apply 15% of discount", () => {
    const cart = new Cart(
      "id",
      [
        { productId: "T-Shirt", quantity: 1, price: 35.99 },
        { productId: "Jeans", quantity: 4, price: 65.5 }
      ],
      new Client("ID", "client 1", "client1@email.com", ClientType.VIP)
    );

    expect(cart.totalWithDiscount).toBe(253.29);
    expect(cart.total).toBe(297.99);
    expect(cart.count).toBe(5);
  });
});