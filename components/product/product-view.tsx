"use client";

import Link from "next/link";
import { RecordMissing } from "@/components/record-missing";
import { SiteHeader } from "@/components/site-header";
import { VerifiedBadge } from "@/components/verified-badge";
import { CatalogStatus } from "@/components/catalog-status";
import { useCatalog } from "@/lib/catalog";
import { mediaUrl } from "@/lib/media";

export function ProductView({ id }: { id: string }) {
  const { products, brands, stores, status } = useCatalog();
  if (status !== "ready") return <CatalogStatus />;
  const product = products.find((item) => item.id === id);
  if (!product) return <RecordMissing title="Бараа олдсонгүй" />;
  const brand = brands.find((item) => item.slug === product.brandSlug);
  const store = stores.find((item) => item.slug === product.storeSlug);

  return (
    <div className="min-h-dvh bg-[#f7f7f7] text-[#222]">
      <SiteHeader />
      <main className="mx-auto grid max-w-[1200px] gap-6 px-4 py-8 lg:grid-cols-[280px_1fr]">
        {product.image ? (
          <img src={mediaUrl(product.image)} alt={product.name} className="aspect-square w-full rounded-md object-cover" />
        ) : (
          <div
            className="grid aspect-square place-items-center rounded-md text-5xl font-black text-white"
            style={{ backgroundColor: store?.color ?? "#444" }}
          >
            {(brand?.name ?? product.brandSlug).slice(0, 1)}
          </div>
        )}
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-[#888]">{product.category}</p>
          <h1 className="mt-2 text-3xl font-black">{product.name}</h1>
          <p className="mt-3 text-2xl font-black">{product.price}</p>
          {product.verified ? (
            <p className="mt-4 flex flex-wrap items-center gap-2 text-sm text-[#067647]">
              <VerifiedBadge />
              Админ authentic гэж баталгаажуулсан, илүү найдвартай.
            </p>
          ) : null}
          <div className="mt-4 flex flex-wrap gap-4 text-sm">
            <Link href={`/brands/${product.brandSlug}`} className="font-semibold text-[#ff6a00]">
              {brand?.name ?? product.brandSlug}
            </Link>
            <Link href={`/shops/${product.storeSlug}`} className="font-semibold text-[#222]">
              {store?.name ?? product.storeSlug}
            </Link>
          </div>
          {product.description ? <p className="mt-4 max-w-xl text-sm leading-6 text-[#444]">{product.description}</p> : null}
          {store ? (
            <div className="mt-6 rounded-md bg-white p-4 text-sm">
              <p className="font-semibold">Дэлгүүртэй холбогдох</p>
              <p className="mt-2">{store.owner}</p>
              <p>{store.phone}</p>
              <p>{store.email}</p>
            </div>
          ) : null}
        </div>
      </main>
    </div>
  );
}
