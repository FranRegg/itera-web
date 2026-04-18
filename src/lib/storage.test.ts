import { loadProducts, saveProducts } from "./storage";
import type { Product } from "../types/product";
import { vi } from "vitest";

describe("storage helpers", () => {
  const sampleProducts: Product[] = [
    {
      id: "iphone-15-128",
      name: "iPhone 15",
      brand: "iPhone",
      capacity: "128GB",
      price: 1450000,
      image: "/products/iphone15.png",
      featured: true
    }
  ];

  beforeEach(() => {
    localStorage.clear();
  });

  it("saves products under the products key", () => {
    saveProducts(sampleProducts);

    expect(localStorage.getItem("products")).toBe(JSON.stringify(sampleProducts));
  });

  it("loads products from localStorage", () => {
    localStorage.setItem("products", JSON.stringify(sampleProducts));

    expect(loadProducts()).toEqual(sampleProducts);
  });

  it("returns fallback when there are no products in localStorage", () => {
    expect(loadProducts(sampleProducts)).toEqual(sampleProducts);
  });

  it("returns fallback when products in localStorage are invalid", () => {
    localStorage.setItem("products", "invalid-json");

    expect(loadProducts(sampleProducts)).toEqual(sampleProducts);
  });

  it("returns fallback when localStorage getItem throws", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("read failed");
    });

    expect(loadProducts(sampleProducts)).toEqual(sampleProducts);
  });

  it("does not throw when localStorage setItem throws", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("write failed");
    });

    expect(() => saveProducts(sampleProducts)).not.toThrow();
  });
});
