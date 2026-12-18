"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { RecordMissing } from "@/components/catalog/record-missing";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { CatalogStatus } from "@/components/catalog/catalog-status";
import { useCatalog } from "@/lib/catalog";
import { brandName as lookupBrand, categoriesOf, filterByCategory, productsForStore, verifiedCount } from "@/lib/catalog-view";
import { formatAccount, phoneDigits } from "@/lib/format";
import { mediaUrl } from "@/lib/media";
import { callLabel, ownerLine, pageTitle, text, transferLine } from "@/lib/text";
import type { Product } from "@/lib/home-data";

export function ShopView({ slug }: { slug: string }) {
  const { stores, products, brands, status } = useCatalog();
  const [category, setCategory] = useState<string>(text.all);
  const store = status === "ready" ? stores.find((item) => item.slug === slug) : undefined;

  useEffect(() => {
    if (!store) return;
    document.title = pageTitle(store.name);
  }, [store]);

  if (status !== "ready") return <CatalogStatus />;
  if (!store) return <RecordMissing title={text.shopMissing} />;

  const listed = productsForStore(products, store.slug);
  const categories = categoriesOf(listed);
  const visible = filterByCategory(listed, category, text.all);
  const authentic = verifiedCount(listed);
  const phone = phoneDigits(store.phone);

  return (
    <div className="min-h-dvh bg-[#f6f4f1] text-[#1a1917] dark:bg-[#141210] dark:text-[#f6f1ea]">
      <SiteHeader />
      <main className="mx-auto max-w-[1120px] px-4 py-8 sm:py-12">
        <nav aria-label="Байршил" className="flex flex-wrap items-center gap-2 text-[11px] tracking-[0.16em] text-[#8a8178] uppercase dark:text-[#b7aea3]">
          <Link href="/" className="hover:text-[#1a1917] dark:hover:text-[#f6f1ea]">
            {text.home}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#1a1917] dark:text-[#f6f1ea]">{store.name}</span>
        </nav>

        <header className="mt-8 grid items-start gap-8 border-b border-[#e4dfd8] pb-10 dark:border-white/10 lg:mt-12 lg:grid-cols-[minmax(0,280px)_1fr] lg:gap-16 lg:pb-14">
          <figure>
            {store.image ? (
              <img src={mediaUrl(store.image)} alt="" className="aspect-[4/5] w-full bg-[#ebe6df] object-cover dark:bg-[#2a2622]" />
            ) : (
              <div
                className="grid aspect-[4/5] place-items-center text-6xl font-medium text-white"
                style={{ backgroundColor: store.color }}
              >
                {store.mark}
              </div>
            )}
          </figure>
          <div className="lg:py-4">
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#8a8178] uppercase dark:text-[#b7aea3]">{text.store}</p>
            <h1 className="mt-3 text-4xl font-medium tracking-tight sm:text-5xl">{store.name}</h1>
            {store.about ? <p className="mt-6 max-w-xl text-[15px] leading-7 text-[#3f3a36] dark:text-[#d9d1c7]">{store.about}</p> : null}
            <dl className="mt-8 grid max-w-md grid-cols-3 gap-4 border-t border-[#e4dfd8] pt-6 text-sm dark:border-white/10">
              <Stat label={text.shop.products} value={String(listed.length)} />
              <Stat label={text.shop.categories} value={String(categories.length)} />
              <Stat label={text.authentic} value={String(authentic)} />
            </dl>
            <p className="mt-6 text-sm text-[#6f675f] dark:text-[#b7aea3]">{ownerLine(store.owner)}</p>
            <div className="mt-6 flex max-w-md flex-col gap-3 sm:flex-row">
              {phone ? (
                <a
                  href={`tel:${phone}`}
                  className="inline-flex h-12 flex-1 items-center justify-center bg-[#1a1917] px-5 text-sm tracking-wide text-white hover:bg-[#333] dark:bg-[#f6f1ea] dark:text-[#141210] dark:hover:bg-white"
                >
                  {callLabel(store.phone)}
                </a>
              ) : null}
              <a
                href={`mailto:${store.email}`}
                className="inline-flex h-12 flex-1 items-center justify-center border border-[#1a1917] px-5 text-sm tracking-wide hover:bg-white dark:border-white/30 dark:hover:bg-white/5"
              >
                {text.email}
              </a>
            </div>
            {store.accountNumber ? (
              <p className="mt-4 text-sm text-[#6f675f] dark:text-[#b7aea3]">
                {transferLine(store.bankName ?? "", formatAccount(store.accountNumber))}
              </p>
            ) : null}
          </div>
        </header>

        <section className="pt-10">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-[11px] font-medium tracking-[0.22em] text-[#8a8178] uppercase dark:text-[#b7aea3]">{text.products}</h2>
            <p className="text-sm text-[#8a8178] dark:text-[#b7aea3]">{visible.length}</p>
          </div>
          {categories.length > 1 ? (
            <div className="mt-5 flex gap-2 overflow-x-auto" role="group" aria-label={text.category}>
              {[text.all, ...categories].map((item) => {
                const selected = item === category;
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setCategory(item)}
                    className={
                      selected
                        ? "h-9 shrink-0 bg-[#1a1917] px-4 text-sm text-white dark:bg-[#f6f1ea] dark:text-[#141210]"
                        : "h-9 shrink-0 border border-[#e4dfd8] px-4 text-sm text-[#6f675f] hover:border-[#1a1917] dark:border-white/15 dark:text-[#b7aea3] dark:hover:border-white/40"
                    }
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          ) : null}
          {visible.length === 0 ? (
            <p className="mt-10 max-w-md text-sm leading-6 text-[#6f675f] dark:text-[#b7aea3]">
              {listed.length === 0 ? text.emptyStoreProducts : text.emptyCategory}
            </p>
          ) : (
            <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-4 lg:grid-cols-6">
              {visible.map((product) => (
                <li key={product.id}>
                  <StoreProduct
                    product={product}
                    brandName={lookupBrand(brands, product.brandSlug)}
                  />
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[11px] tracking-[0.16em] text-[#8a8178] uppercase dark:text-[#b7aea3]">{label}</dt>
      <dd className="mt-1 text-lg font-medium">{value}</dd>
    </div>
  );
}

function StoreProduct({ product, brandName }: { product: Product; brandName: string }) {
  return (
    <Link href={`/products/${product.id}`} className="group block">
      {product.image ? (
        <img src={mediaUrl(product.image)} alt={product.name} className="aspect-square w-full bg-[#ebe6df] object-cover dark:bg-[#2a2622]" />
      ) : (
        <span className="grid aspect-square place-items-center bg-[#ebe6df] text-2xl font-medium dark:bg-[#2a2622]">{brandName.slice(0, 1)}</span>
      )}
      <span className="mt-2 block text-[11px] tracking-[0.16em] text-[#8a8178] uppercase dark:text-[#b7aea3]">{brandName}</span>
      <span className="mt-1 block text-sm group-hover:text-[#ff6a00]">{product.name}</span>
      <span className="mt-1 flex items-center gap-2 text-sm font-medium">
        {product.price}
        {product.verified ? <span className="text-[11px] font-normal tracking-wide text-[#3f5c4b] dark:text-[#8dcea8]">{text.authentic}</span> : null}
      </span>
    </Link>
  );
}
