import { loadProducts, saveProducts } from "./storage";
import type { Product } from "../types/product";

describe("storage helpers", () => {
  const sampleProducts: Product[] = [
    {
      id: "iphone-15-128gb",
      name: "iPhone 15",
      brand: "iPhone",
      capacity: "128GB",
      price: 999,
      image: "/images/iphone-15.jpg",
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
});
