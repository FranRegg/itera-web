import { createContext, useContext, useState, type ReactNode } from "react";
import { seedProducts } from "../data/seedProducts";
import { loadProducts, saveProducts } from "../lib/storage";
import type { Product } from "../types/product";

interface ProductsContextValue {
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (id: string, product: Partial<Omit<Product, "id">>) => void;
  removeProduct: (id: string) => void;
}

const ProductsContext = createContext<ProductsContextValue | undefined>(undefined);

export function ProductsProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(() => loadProducts(seedProducts));

  const addProduct = (product: Product) => {
    setProducts((currentProducts) => {
      if (currentProducts.some((currentProduct) => currentProduct.id === product.id)) {
        return currentProducts;
      }

      const nextProducts = [...currentProducts, product];
      saveProducts(nextProducts);
      return nextProducts;
    });
  };

  const updateProduct = (id: string, product: Partial<Omit<Product, "id">>) => {
    setProducts((currentProducts) => {
      const nextProducts = currentProducts.map((currentProduct) =>
        currentProduct.id === id ? { ...currentProduct, ...product, id: currentProduct.id } : currentProduct
      );
      saveProducts(nextProducts);
      return nextProducts;
    });
  };

  const removeProduct = (id: string) => {
    setProducts((currentProducts) => {
      const nextProducts = currentProducts.filter((product) => product.id !== id);
      saveProducts(nextProducts);
      return nextProducts;
    });
  };

  return (
    <ProductsContext.Provider value={{ products, addProduct, updateProduct, removeProduct }}>
      {children}
    </ProductsContext.Provider>
  );
}

export function useProducts(): ProductsContextValue {
  const context = useContext(ProductsContext);

  if (!context) {
    throw new Error("useProducts must be used within a ProductsProvider");
  }

  return context;
}
