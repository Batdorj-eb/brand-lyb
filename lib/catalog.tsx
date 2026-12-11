"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Brand, Product, Store } from "@/lib/home-data";

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4001";

type CatalogStatus = "loading" | "ready" | "error";

type CatalogValue = {
  status: CatalogStatus;
  error: string;
  currentWeek: string;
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
  const [stores, setStores] = useState<Store[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  const reload = useCallback(async () => {
    try {
      const response = await fetch(`${apiUrl}/api/catalog`, { cache: "no-store" });
      if (!response.ok) throw new Error("Каталог уншиж чадсангүй");
      const data = (await response.json()) as {
        currentWeek: string;
        stores: Store[];
        brands: Brand[];
        products: Product[];
      };
      setCurrentWeek(data.currentWeek);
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
    () => ({ status, error, currentWeek, stores, brands, products, reload }),
    [brands, currentWeek, error, products, reload, status, stores],
  );

  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog() {
  const value = useContext(CatalogContext);
  if (!value) throw new Error("CatalogProvider байхгүй.");
  return value;
}
