import { Client } from "../../../client/domain/entities/client";

export type CartItem = {
  productId: string;
  quantity: number;
  price: number;
};

// improvement point: use a library to handle money, such as money.js or decimal.js
export class Cart {
  id: string;
  items: CartItem[];
  client: Client;
  total: number;
  count: number;
  discount: number;
  totalWithDiscount: number;

  constructor(id: string, items: CartItem[], client: Client) {
    this.id = id;
    this.items = items;
    this.client = client;
    this.total = this.calculateTotal();
    this.count = this.countItems();
    this.totalWithDiscount = this.applyDiscount();
    this.discount = Number((this.total - this.totalWithDiscount).toFixed(2));
  }

  private countItems(): number {
    return this.items.reduce((acc, item) => acc + item.quantity, 0);
  }

  private applyDiscount(): number {
    if (this.client.type === "COMMON") {
      return Number((this.total - this.cheapestItemDiscount()).toFixed(2));
    }

    const cheapestItemDiscountValue = this.cheapestItemDiscount();
    const discount = this.total * 0.15; // 15% discount for VIP clients

    if (cheapestItemDiscountValue > discount) {
      return Number((this.total - cheapestItemDiscountValue).toFixed(2));
    }
    return Number((this.total - discount).toFixed(2));
  }

  private calculateTotal(): number {
    return Number(
      this.items
        .reduce((acc, item) => acc + item.price * item.quantity, 0)
        .toFixed(2)
    );
  }

  private cheapestItemDiscount(): number {
    const sortedItems = [...this.items].sort((a, b) => a.price - b.price);
    const discountItens = Math.floor(this.count / 3);

    let remainingDiscounts = discountItens;
    let totalDiscount = 0;
    let itemIndex = 0;

    while (remainingDiscounts > 0 && itemIndex < sortedItems.length) {
      const item = sortedItems[itemIndex];
      const discountsToApply = Math.min(remainingDiscounts, item.quantity);
      totalDiscount += discountsToApply * item.price;
      remainingDiscounts -= discountsToApply;
      itemIndex++;
    }

    return totalDiscount;
  }
}