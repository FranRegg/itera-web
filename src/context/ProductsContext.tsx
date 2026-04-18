import { createContext, useContext, useState, type ReactNode } from "react";
import { seedProducts } from "../data/seedProducts";
import { loadProducts, saveProducts } from "../lib/storage";
import type { Product } from "../types/product";

interface ProductsContextValue {
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  removeProduct: (id: string) => void;
}

const ProductsContext = createContext<ProductsContextValue | undefined>(undefined);

export function ProductsProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(() => loadProducts(seedProducts));

  const addProduct = (product: Product) => {
    setProducts((currentProducts) => {
      const nextProducts = [...currentProducts, product];
      saveProducts(nextProducts);
      return nextProducts;
    });
  };

  const updateProduct = (id: string, product: Partial<Product>) => {
    setProducts((currentProducts) => {
      const nextProducts = currentProducts.map((currentProduct) =>
        currentProduct.id === id ? { ...currentProduct, ...product } : currentProduct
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
