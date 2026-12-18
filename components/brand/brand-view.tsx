"use client";

import { ProductCard } from "@/components/catalog/product-card";
import { RecordMissing } from "@/components/catalog/record-missing";
import { SiteHeader } from "@/components/layout/site-header";
import { CatalogStatus } from "@/components/catalog/catalog-status";
import { productsForBrand } from "@/lib/catalog-view";
import { isActiveRange, rangeLabel } from "@/lib/format";
import { useCatalog } from "@/lib/catalog";
import { mediaUrl } from "@/lib/media";
import { paidWeek, text } from "@/lib/text";

export function BrandView({ slug }: { slug: string }) {
  const { brands, products, stores, today, status } = useCatalog();
  if (status !== "ready") return <CatalogStatus />;
  const brand = brands.find((item) => item.slug === slug);
  if (!brand) return <RecordMissing title={text.brandPage.missing} />;
  const listed = productsForBrand(products, brand.slug);
  const featured = isActiveRange(brand.featuredFrom, brand.featuredUntil, today);

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <SiteHeader />
      <main className="mx-auto max-w-[1200px] px-4 py-8">
        <div className="flex items-center gap-4">
          {brand.image ? <img src={mediaUrl(brand.image)} alt="" className="h-16 w-16 rounded-md object-cover" /> : null}
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#ff6a00]">{text.brandPage.kicker}</p>
            <h1 className="mt-2 text-3xl font-black">{brand.name}</h1>
          </div>
        </div>
        {featured ? (
          <p className="mt-3 text-sm text-[#c2410c] dark:text-[#ffb080]">
            {paidWeek(rangeLabel(brand.featuredFrom ?? "", brand.featuredUntil ?? ""))}
          </p>
        ) : null}
        <h2 className="mt-8 text-base font-bold">{text.brandPage.goods}</h2>
        {listed.length === 0 ? (
          <p className="mt-3 text-sm text-muted-foreground">{text.brandPage.empty}</p>
        ) : (
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {listed.map((product) => {
              const store = stores.find((item) => item.slug === product.storeSlug);
              return (
                <li key={product.id}>
                  <ProductCard
                    product={product}
                    brandName={brand.name}
                    storeName={store?.name ?? product.storeSlug}
                    tone={store?.color ?? "#444"}
                  />
                </li>
              );
            })}
          </ul>
        )}
      </main>
    </div>
  );
}
