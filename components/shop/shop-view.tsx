"use client";

import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { RecordMissing } from "@/components/record-missing";
import { SiteHeader } from "@/components/site-header";
import { CatalogStatus } from "@/components/catalog-status";
import { useCatalog } from "@/lib/catalog";
import { mediaUrl } from "@/lib/media";

export function ShopView({ slug }: { slug: string }) {
  const { stores, products, brands, status } = useCatalog();
  if (status !== "ready") return <CatalogStatus />;
  const store = stores.find((item) => item.slug === slug);
  if (!store) return <RecordMissing title="Дэлгүүр олдсонгүй" />;
  const listed = products.filter((item) => item.storeSlug === store.slug);

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <SiteHeader />
      <main className="mx-auto max-w-[1200px] px-4 py-8">
        <div className="flex items-start gap-4">
          {store.image ? (
            <img src={mediaUrl(store.image)} alt="" className="h-14 w-14 rounded-xl object-cover" />
          ) : (
            <span className="grid h-14 w-14 place-items-center rounded-xl text-xl font-black text-white" style={{ backgroundColor: store.color }}>
              {store.mark}
            </span>
          )}
          <div>
            <h1 className="text-3xl font-black">{store.name}</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">{store.about}</p>
            <dl className="mt-3 space-y-1 text-sm">
              <div>Эзэмшигч: {store.owner}</div>
              <div>Утас: {store.phone}</div>
              <div>И-мэйл: {store.email}</div>
              {store.accountNumber ? (
                <div>
                  Данс: {store.bankName} {store.accountNumber.replace(/(\d{4})(?=\d)/g, "$1 ")}
                </div>
              ) : null}
            </dl>
            <Link href={`/products/new?store=${store.slug}`} className="mt-4 inline-block text-sm font-semibold text-[#ff6a00]">
              Энэ дэлгүүрт бараа нэмэх
            </Link>
          </div>
        </div>
        <h2 className="mt-8 text-base font-bold">Зарах бараа</h2>
        {listed.length === 0 ? (
          <p className="mt-3 text-sm text-muted-foreground">Энэ дэлгүүр бараа байршуулаагүй байна.</p>
        ) : (
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {listed.map((product) => {
              const brand = brands.find((item) => item.slug === product.brandSlug);
              return (
                <li key={product.id}>
                  <ProductCard product={product} brandName={brand?.name ?? product.brandSlug} storeName={store.name} tone={store.color} />
                </li>
              );
            })}
          </ul>
        )}
      </main>
    </div>
  );
}
