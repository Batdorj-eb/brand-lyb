"use client";

import Link from "next/link";
import { ProductCard } from "@/components/catalog/product-card";
import { isActiveRange, rangeLabel } from "@/lib/format";
import { brandName as lookupBrand } from "@/lib/catalog-view";
import { useCatalog } from "@/lib/catalog";
import { mediaUrl } from "@/lib/media";
import { text } from "@/lib/text";

export function HomeShowcase() {
  const { brands, products, stores, today, status } = useCatalog();
  const featured = brands.filter((brand) => isActiveRange(brand.featuredFrom, brand.featuredUntil, today));
  const featuredStores = stores.filter((store) => isActiveRange(store.featuredFrom ?? null, store.featuredUntil ?? null, today));
  const featuredProducts = products.filter((product) => isActiveRange(product.featuredFrom ?? null, product.featuredUntil ?? null, today));

  return (
    <section>
      <h2 className="flex items-center justify-center gap-4 text-[13px] font-medium tracking-widest text-foreground/80 uppercase">
        <span className="h-px w-20 bg-border" />
        {text.marketplace.weekBrands}
        <span className="h-px w-20 bg-border" />
      </h2>
      {status !== "ready" ? (
        <p className="mt-6 text-center text-sm text-muted-foreground">{status === "error" ? text.marketplace.brandLoadFailed : text.loading}</p>
      ) : featured.length === 0 ? (
        <p className="mt-6 text-center text-sm text-muted-foreground">{text.marketplace.noPaidBrand}</p>
      ) : (
        <div className="mt-6 overflow-x-auto">
          <ul className="mx-auto flex items-center justify-center gap-3" style={{ width: "max-content", minWidth: "100%" }}>
            {featured.map((brand) => (
              <li key={brand.slug}>
                <Link
                  href={`/brands/${brand.slug}`}
                  title={brand.name}
                  className="block bg-white"
                  style={{ position: "relative", width: 112, height: 112, border: "1px solid #e6e6e6" }}
                >
                  {brand.image ? (
                    <img
                      src={mediaUrl(brand.image)}
                      alt={brand.name}
                      style={{ position: "absolute", top: 10, left: 10, width: 90, height: 90, objectFit: "contain" }}
                    />
                  ) : (
                    <span
                      className="grid place-items-center text-lg font-black text-foreground/70"
                      style={{ position: "absolute", inset: 0 }}
                    >
                      {brand.name.slice(0, 1)}
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
      {featuredStores.length > 0 ? (
        <div className="mt-8">
          <h2 className="text-base font-bold">{text.marketplace.weekStores}</h2>
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {featuredStores.map((store) => (
              <li key={store.slug}>
                <Link href={`/shops/${store.slug}`} className="block overflow-hidden rounded-md border border-[#ffe0c2] bg-card hover:border-[#ff6a00] dark:border-[#5a3a22]">
                  {store.image ? (
                    <img src={mediaUrl(store.image)} alt="" className="aspect-[4/3] w-full object-cover" />
                  ) : (
                    <span className="grid aspect-[4/3] place-items-center text-3xl font-black text-white" style={{ backgroundColor: store.color }}>
                      {store.mark}
                    </span>
                  )}
                  <span className="block px-3 pt-3 text-sm font-black tracking-wide text-foreground">{store.name}</span>
                  {store.featuredFrom && store.featuredUntil ? (
                    <span className="block px-3 pb-3 text-[11px] text-muted-foreground">{rangeLabel(store.featuredFrom, store.featuredUntil)}</span>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      {featuredProducts.length > 0 ? (
        <div className="mt-8">
          <h2 className="text-base font-bold">{text.marketplace.weekProducts}</h2>
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {featuredProducts.map((product) => {
              const store = stores.find((item) => item.slug === product.storeSlug);
              return (
                <li key={product.id} className="min-w-0">
                  <ProductCard
                    product={product}
                    brandName={lookupBrand(brands, product.brandSlug)}
                    storeName={store?.name ?? product.storeSlug}
                    tone={store?.color ?? "#444"}
                  />
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
