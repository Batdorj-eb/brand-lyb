"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { RecordMissing } from "@/components/record-missing";
import { SiteHeader } from "@/components/site-header";
import { CatalogStatus } from "@/components/catalog-status";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useCatalog } from "@/lib/catalog";
import { mediaUrl } from "@/lib/media";
import type { Product } from "@/lib/home-data";

export function ProductView({ id }: { id: string }) {
  const { products, brands, stores, status } = useCatalog();
  const [payOpen, setPayOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const product = status === "ready" ? products.find((item) => item.id === id) : undefined;

  useEffect(() => {
    if (!product) return;
    document.title = `${product.name} — Lyb`;
  }, [product]);

  if (status !== "ready") return <CatalogStatus />;
  if (!product) return <RecordMissing title="Бараа олдсонгүй" />;

  const brand = brands.find((item) => item.slug === product.brandSlug);
  const store = stores.find((item) => item.slug === product.storeSlug);
  const brandName = brand?.name ?? product.brandSlug;
  const storeName = store?.name ?? product.storeSlug;
  const phone = store?.phone.replace(/[^\d+]/g, "") ?? "";
  const related = products
    .filter((item) => item.id !== product.id && (item.brandSlug === product.brandSlug || item.category === product.category))
    .sort((a, b) => Number(b.brandSlug === product.brandSlug) - Number(a.brandSlug === product.brandSlug))
    .slice(0, 4);

  return (
    <div className="min-h-dvh bg-[#f6f4f1] text-[#1a1917] dark:bg-[#141210] dark:text-[#f6f1ea]">
      <SiteHeader />
      <main className="mx-auto max-w-[1120px] px-4 py-8 sm:py-12">
        <nav aria-label="Байршил" className="flex flex-wrap items-center gap-2 text-[11px] tracking-[0.16em] text-[#8a8178] uppercase dark:text-[#b7aea3]">
          <Link href="/home" className="hover:text-[#1a1917] dark:hover:text-[#f6f1ea]">
            Нүүр
          </Link>
          <span aria-hidden="true">/</span>
          <Link href={`/home?category=${encodeURIComponent(product.category)}`} className="hover:text-[#1a1917] dark:hover:text-[#f6f1ea]">
            {product.category}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#1a1917] dark:text-[#f6f1ea]">{product.name}</span>
        </nav>

        <article className="mt-8 grid items-start gap-10 lg:mt-12 lg:grid-cols-2 lg:gap-16">
          <figure className="lg:sticky lg:top-8">
            {product.image ? (
              <img
                src={mediaUrl(product.image)}
                alt={product.name}
                className="aspect-[4/5] w-full bg-[#ebe6df] dark:bg-[#2a2622] object-cover"
              />
            ) : (
              <div className="grid aspect-[4/5] place-items-center bg-[#ebe6df] dark:bg-[#2a2622] text-6xl font-medium tracking-tight">
                {brandName.slice(0, 1)}
              </div>
            )}
          </figure>

          <div className="lg:py-4">
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#8a8178] dark:text-[#b7aea3] uppercase">{product.category}</p>
            <p className="mt-4">
              <Link href={`/brands/${product.brandSlug}`} className="text-sm tracking-[0.18em] uppercase hover:text-[#ff6a00]">
                {brandName}
              </Link>
            </p>
            <h1 className="mt-3 max-w-md text-4xl font-medium tracking-tight sm:text-5xl">{product.name}</h1>
            <p className="mt-8 text-2xl font-medium tracking-tight">{product.price}</p>
            <Dialog  
              open={payOpen}
              onOpenChange={(open) => {
                setPayOpen(open);
                if (!open) setCopied(false);
              }}
            >
              <DialogTrigger asChild>
                <button
                  type="button"
                  className="mt-8 inline-flex h-12 w-full max-w-md items-center justify-center bg-[#ff6a00] px-5 text-sm font-medium tracking-wide text-white hover:bg-[#e85f00]"
                >
                  Худалдан авах
                </button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Худалдан авах</DialogTitle>
                  <DialogDescription>
                    дүн {product.price} 
                  </DialogDescription>
                </DialogHeader>
                {store?.accountNumber ? (
                  <div>
                    <p className="text-sm text-muted-foreground">{store.bankName}</p>
                    <div className="mt-1 flex items-center justify-between gap-3">
                      <p className="text-lg font-medium tracking-wide">{formatAccount(store.accountNumber)}</p>
                      <button
                        type="button"
                        className="text-sm font-medium text-[#ff6a00]"
                        onClick={() => {
                          setCopied(true);
                          window.setTimeout(() => setCopied(false), 1600);
                          void copyText(store.accountNumber ?? "");
                        }}
                      >
                        {copied ? "Хуулсан" : "Хуулах"}
                      </button>
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">Хүлээн авагч: {store.owner}</p>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">Дэлгүүр дансаа оруулаагүй байна. Утсаар тохиролцоно уу.</p>
                )}
              </DialogContent>
            </Dialog>
            {product.verified ? (
              <p className="mt-4 flex items-center gap-2 text-sm text-[#3f5c4b] dark:text-[#8dcea8]">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#3f5c4b] dark:bg-[#8dcea8]" aria-hidden="true" />
                Authentic — админ баталгаажуулсан
              </p>
            ) : null}

            {product.description ? (
              <p className="mt-8 max-w-md text-[15px] leading-7 text-[#3f3a36] dark:text-[#d9d1c7]">{product.description}</p>
            ) : null}

            <dl className="mt-8 max-w-md border-t border-[#e4dfd8] dark:border-white/10 text-sm">
              <Fact label="Брэнд" value={brandName} href={`/brands/${product.brandSlug}`} />
              <Fact label="Ангилал" value={product.category} href={`/home?category=${encodeURIComponent(product.category)}`} />
              <Fact label="Дэлгүүр" value={storeName} href={`/shops/${product.storeSlug}`} />
            </dl>

            {store ? (
              <section className="mt-10 max-w-md border-t border-[#e4dfd8] dark:border-white/10 pt-8">
                <p className="text-[11px] font-medium tracking-[0.22em] text-[#8a8178] dark:text-[#b7aea3] uppercase">Дэлгүүр</p>
                <div className="mt-4 flex items-center gap-4">
                  {store.image ? (
                    <img src={mediaUrl(store.image)} alt="" className="h-14 w-14 object-cover" />
                  ) : (
                    <span
                      className="grid h-14 w-14 place-items-center text-lg font-medium text-white"
                      style={{ backgroundColor: store.color }}
                    >
                      {store.mark}
                    </span>
                  )}
                  <div>
                    <Link href={`/shops/${store.slug}`} className="text-lg font-medium hover:text-[#ff6a00]">
                      {store.name}
                    </Link>
                    <p className="mt-0.5 text-sm text-[#6f675f] dark:text-[#b7aea3]">{store.owner}</p>
                  </div>
                </div>
                {store.about ? <p className="mt-4 text-sm leading-6 text-[#6f675f] dark:text-[#b7aea3]">{store.about}</p> : null}
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  {phone ? (
                    <a
                      href={`tel:${phone}`}
                      className="inline-flex h-12 flex-1 items-center justify-center bg-[#1a1917] px-5 text-sm tracking-wide text-white hover:bg-[#333] dark:bg-[#f6f1ea] dark:text-[#141210] dark:hover:bg-white"
                    >
                      Залгах · {store.phone}
                    </a>
                  ) : null}
                  <a
                    href={`mailto:${store.email}`}
                    className="inline-flex h-12 flex-1 items-center justify-center border border-[#1a1917] px-5 text-sm tracking-wide hover:bg-white dark:border-white/30 dark:hover:bg-white/5"
                  >
                    И-мэйл
                  </a>
                </div>
              </section>
            ) : null}
          </div>
        </article>

        {related.length > 0 ? (
          <section className="mt-16 border-t border-[#e4dfd8] dark:border-white/10 pt-10 sm:mt-20">
            <h2 className="text-[11px] font-medium tracking-[0.22em] text-[#8a8178] dark:text-[#b7aea3] uppercase">Төстэй бараа</h2>
            <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-4">
              {related.map((item) => (
                <li key={item.id}>
                  <RelatedCard
                    product={item}
                    brandName={brands.find((entry) => entry.slug === item.brandSlug)?.name ?? item.brandSlug}
                  />
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </main>
      <footer className="border-t border-[#e4dfd8] dark:border-white/10">
        <div className="mx-auto flex max-w-[1120px] flex-col gap-1 px-4 py-6 text-sm text-[#8a8178] dark:text-[#b7aea3] sm:flex-row sm:items-center sm:justify-between">
          <p>Lyb — дэлгүүрүүд бараагаа нэг платформоор зарна.</p>
          <p>© 2026 Lyb</p>
        </div>
      </footer>
    </div>
  );
}

async function copyText(value: string) {
  const pending = navigator.clipboard
    ?.writeText(value)
    .then(() => true)
    .catch(() => false);
  const timedOut = new Promise<boolean>((resolve) => {
    window.setTimeout(() => resolve(false), 500);
  });
  const copied = pending ? await Promise.race([pending, timedOut]) : false;
  if (copied) return;
  const field = document.createElement("textarea");
  field.value = value;
  field.setAttribute("readonly", "");
  field.style.position = "fixed";
  field.style.left = "-9999px";
  document.body.append(field);
  field.select();
  document.execCommand("copy");
  field.remove();
}

function formatAccount(value: string) {
  return value.replace(/(\d{4})(?=\d)/g, "$1 ");
}

function Fact({ label, value, href }: { label: string; value: string; href: string }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-b border-[#e4dfd8] dark:border-white/10 py-3">
      <dt className="text-[#8a8178] dark:text-[#b7aea3]">{label}</dt>
      <dd>
        <Link href={href} className="font-medium hover:text-[#ff6a00]">
          {value}
        </Link>
      </dd>
    </div>
  );
}

function RelatedCard({ product, brandName }: { product: Product; brandName: string }) {
  return (
    <Link href={`/products/${product.id}`} className="group block">
      {product.image ? (
        <img
          src={mediaUrl(product.image)}
          alt={product.name}
          className="aspect-[4/5] w-full bg-[#ebe6df] dark:bg-[#2a2622] object-cover"
        />
      ) : (
        <span className="grid aspect-[4/5] place-items-center bg-[#ebe6df] dark:bg-[#2a2622] text-3xl font-medium">{brandName.slice(0, 1)}</span>
      )}
      <span className="mt-3 block text-[11px] tracking-[0.16em] text-[#8a8178] dark:text-[#b7aea3] uppercase">{brandName}</span>
      <span className="mt-1 block text-sm group-hover:text-[#ff6a00]">{product.name}</span>
      <span className="mt-1 block text-sm font-medium">{product.price}</span>
    </Link>
  );
}
