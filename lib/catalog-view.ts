import type { Brand, Product, Store } from "@/lib/home-data";

export function productsForStore(products: Product[], slug: string) {
  return products.filter((item) => item.storeSlug === slug);
}

export function productsForBrand(products: Product[], slug: string) {
  return products.filter((item) => item.brandSlug === slug);
}

export function categoriesOf(products: Product[]) {
  return [...new Set(products.map((item) => item.category))];
}

export function filterByCategory(products: Product[], category: string, allLabel: string) {
  if (category === allLabel) return products;
  return products.filter((item) => item.category === category);
}

export function verifiedCount(products: Product[]) {
  return products.filter((item) => item.verified).length;
}

export function relatedProducts(products: Product[], product: Product, limit = 4) {
  return products
    .filter((item) => item.id !== product.id && (item.brandSlug === product.brandSlug || item.category === product.category))
    .sort((a, b) => Number(b.brandSlug === product.brandSlug) - Number(a.brandSlug === product.brandSlug))
    .slice(0, limit);
}

export function filterCatalog(products: Product[], brands: Brand[], stores: Store[], query: string, category: string) {
  const q = query.trim().toLowerCase();
  return products.filter((product) => {
    if (category && product.category !== category) return false;
    if (!q) return true;
    const brand = brands.find((item) => item.slug === product.brandSlug);
    const store = stores.find((item) => item.slug === product.storeSlug);
    return `${product.name} ${brand?.name ?? ""} ${store?.name ?? ""}`.toLowerCase().includes(q);
  });
}

export function brandName(brands: Brand[], slug: string) {
  return brands.find((item) => item.slug === slug)?.name ?? slug;
}

export function homePath(query: string, category: string, allLabel: string) {
  const params = new URLSearchParams();
  const q = query.trim();
  if (q) params.set("q", q);
  if (category && category !== allLabel) params.set("category", category);
  return params.size ? `/?${params}` : "/";
}
