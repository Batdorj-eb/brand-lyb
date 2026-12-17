"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { categories as fallbackCategories, type Brand, type Product, type Store } from "@/lib/home-data";

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4001";

type CatalogStatus = "loading" | "ready" | "error";

type CatalogValue = {
  status: CatalogStatus;
  error: string;
  currentWeek: string;
  categories: string[];
  stores: Store[];
  brands: Brand[];
  products: Product[];
  reload: () => Promise<void>;
};

const CatalogContext = createContext<CatalogValue | null>(null);

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<CatalogStatus>("loading");
  const [error, setError] = useState("");
  const [currentWeek, setCurrentWeek] = useState("");
  const [categories, setCategories] = useState<string[]>(fallbackCategories);
  const [stores, setStores] = useState<Store[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  const reload = useCallback(async () => {
    try {
      const response = await fetch(`${apiUrl}/api/catalog`, { cache: "no-store" });
      if (!response.ok) throw new Error("Каталог уншиж чадсангүй");
      const data = (await response.json()) as {
        currentWeek: string;
        categories?: string[];
        stores: Store[];
        brands: Brand[];
        products: Product[];
      };
      setCurrentWeek(data.currentWeek);
      if (Array.isArray(data.categories) && data.categories.length) setCategories(data.categories);
      setStores(data.stores);
      setBrands(data.brands);
      setProducts(data.products);
      setError("");
      setStatus("ready");
    } catch {
      setError("Сервертэй холбогдож чадсангүй. brand-lyb-api ассан эсэхийг шалгана уу.");
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  const value = useMemo(
    () => ({ status, error, currentWeek, categories, stores, brands, products, reload }),
    [brands, categories, currentWeek, error, products, reload, status, stores],
  );

  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog() {
  const value = useContext(CatalogContext);
  if (!value) throw new Error("CatalogProvider байхгүй.");
  return value;
}
