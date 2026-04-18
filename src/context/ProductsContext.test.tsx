import { ReactNode } from "react";
import { renderHook, act } from "@testing-library/react";
import { describe, expect, it, beforeEach, vi } from "vitest";
import { ProductsProvider, useProducts } from "./ProductsContext";
import { seedProducts } from "../data/seedProducts";
import { loadProducts, saveProducts } from "../lib/storage";
import type { Product } from "../types/product";

vi.mock("../lib/storage", async () => {
  const actual = await vi.importActual<typeof import("../lib/storage")>("../lib/storage");
  return {
    ...actual,
    loadProducts: vi.fn(),
    saveProducts: vi.fn()
  };
});

describe("ProductsContext", () => {
  const wrapper = ({ children }: { children: ReactNode }) => (
    <ProductsProvider>{children}</ProductsProvider>
  );

  const mockedLoadProducts = vi.mocked(loadProducts);
  const mockedSaveProducts = vi.mocked(saveProducts);

  beforeEach(() => {
    vi.clearAllMocks();
    mockedLoadProducts.mockReturnValue(seedProducts);
  });

  it("initializes products from loadProducts(seedProducts)", () => {
    const { result } = renderHook(() => useProducts(), { wrapper });

    expect(mockedLoadProducts).toHaveBeenCalledWith(seedProducts);
    expect(result.current.products).toEqual(seedProducts);
  });

  it("adds a product and persists the next state", () => {
    const { result } = renderHook(() => useProducts(), { wrapper });
    const nextProduct: Product = {
      id: "iphone-16-256",
      name: "iPhone 16",
      brand: "iPhone",
      capacity: "256GB",
      price: 1999000,
      image: "/products/iphone16.png",
      featured: false
    };

    act(() => {
      result.current.addProduct(nextProduct);
    });

    expect(result.current.products).toEqual([...seedProducts, nextProduct]);
    expect(mockedSaveProducts).toHaveBeenLastCalledWith([...seedProducts, nextProduct]);
  });

  it("updates a product by id and persists the next state", () => {
    const { result } = renderHook(() => useProducts(), { wrapper });
    const patch: Partial<Product> = {
      price: 1550000,
      featured: false
    };

    act(() => {
      result.current.updateProduct("iphone-15-128", patch);
    });

    const expected = seedProducts.map((product) =>
      product.id === "iphone-15-128" ? { ...product, ...patch } : product
    );

    expect(result.current.products).toEqual(expected);
    expect(mockedSaveProducts).toHaveBeenLastCalledWith(expected);
  });

  it("removes a product by id and persists the next state", () => {
    const { result } = renderHook(() => useProducts(), { wrapper });

    act(() => {
      result.current.removeProduct("s24-256");
    });

    const expected = seedProducts.filter((product) => product.id !== "s24-256");

    expect(result.current.products).toEqual(expected);
    expect(mockedSaveProducts).toHaveBeenLastCalledWith(expected);
  });

  it("throws when useProducts is used outside the provider", () => {
    expect(() => renderHook(() => useProducts())).toThrow(
      "useProducts must be used within a ProductsProvider"
    );
  });
});
