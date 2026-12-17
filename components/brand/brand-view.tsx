"use client";

import { ProductCard } from "@/components/product-card";
import { RecordMissing } from "@/components/record-missing";
import { SiteHeader } from "@/components/site-header";
import { CatalogStatus } from "@/components/catalog-status";
import { weekLabel } from "@/lib/home-data";
import { useCatalog } from "@/lib/catalog";
import { mediaUrl } from "@/lib/media";

export function BrandView({ slug }: { slug: string }) {
  const { brands, products, stores, currentWeek, status } = useCatalog();
  if (status !== "ready") return <CatalogStatus />;
  const brand = brands.find((item) => item.slug === slug);
  if (!brand) return <RecordMissing title="Брэнд олдсонгүй" />;
  const listed = products.filter((item) => item.brandSlug === brand.slug);
  const featured = brand.featuredWeek === currentWeek;

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <SiteHeader />
      <main className="mx-auto max-w-[1200px] px-4 py-8">
        <div className="flex items-center gap-4">
          {brand.image ? <img src={mediaUrl(brand.image)} alt="" className="h-16 w-16 rounded-md object-cover" /> : null}
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#ff6a00]">БРЭНД</p>
            <h1 className="mt-2 text-3xl font-black">{brand.name}</h1>
          </div>
        </div>
        {featured ? (
          <p className="mt-3 text-sm text-[#c2410c] dark:text-[#ffb080]">
            Төлбөртэй · {weekLabel(currentWeek)} нүүрэнд харагдана.
          </p>
        ) : null}
        <h2 className="mt-8 text-base font-bold">Энэ брэндийн бараа</h2>
        {listed.length === 0 ? (
          <p className="mt-3 text-sm text-muted-foreground">Энэ брендээр бараа алга.</p>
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
