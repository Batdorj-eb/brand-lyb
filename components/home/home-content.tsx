"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { HomeShowcase } from "@/components/home/home-showcase";
import { ProductCard } from "@/components/product-card";
import { useCatalog } from "@/lib/catalog";
import { mediaUrl } from "@/lib/media";

export function HomeContent() {
  const params = useSearchParams();
  const { products, brands, stores, status, error } = useCatalog();
  const featuredStores = stores.slice(0, 4);
  const q = (params.get("q") ?? "").trim().toLowerCase();
  const category = params.get("category") ?? "";
  const filtered = products.filter((product) => {
    if (category && product.category !== category) return false;
    if (!q) return true;
    const brand = brands.find((item) => item.slug === product.brandSlug);
    const store = stores.find((item) => item.slug === product.storeSlug);
    return `${product.name} ${brand?.name ?? ""} ${store?.name ?? ""}`.toLowerCase().includes(q);
  });

  return (
    <main className="mx-auto w-full max-w-[1200px] px-4 pt-2 pb-12">
      <section className="grid gap-3 lg:grid-cols-[1.75fr_1fr]">
        <article className="relative min-h-[300px] overflow-hidden rounded-md text-white">
          <Image
            src="/banners/hero.jpg"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 760px, 100vw"
            className="object-cover object-[78%_center]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/10" />
          <div className="relative px-8 py-8">
            <p className="text-sm font-medium text-white/80">11.5 – 11.12</p>
            <h1 className="mt-3 max-w-md text-4xl font-black tracking-tight sm:text-5xl">
              Нээлтийн
              <span className="mt-1 block text-[#fde68a]">20% хүртэл</span>
            </h1>
            <p className="mt-4 max-w-sm text-sm leading-6 text-white/85">
              Бүртгэлтэй дэлгүүрүүдийн сонгосон бараа нэг нүүрнээс. Дэлгүүр бүр өөрийн нэр, үнэ, нөөцтэй.
            </p>
            <ul className="mt-6 flex items-center gap-2">
              {featuredStores.map((shop) => (
                <li key={shop.slug} title={shop.name}>
                  {shop.image ? (
                    <img src={mediaUrl(shop.image)} alt="" className="h-8 w-8 rounded-full border border-white/30 object-cover" />
                  ) : (
                    <span
                      className="grid h-8 w-8 place-items-center rounded-full border border-white/30 text-xs font-bold"
                      style={{ backgroundColor: shop.color }}
                    >
                      {shop.mark}
                    </span>
                  )}
                </li>
              ))}
              <li className="text-xs text-white/80">+{Math.max(stores.length - featuredStores.length, 0)} дэлгүүр</li>
            </ul>
          </div>
        </article>

        <div className="grid gap-3">
          <article className="flex min-h-[144px] flex-col justify-between rounded-md bg-[#e8f2ff] px-5 py-4 text-[#163a63] dark:bg-[#172433] dark:text-[#d7e7ff]">
            <div>
              <p className="text-[11px] font-bold tracking-[0.14em] text-[#2563eb] dark:text-[#8eb6ff]">ШИНЭ ХЭРЭГЛЭГЧ</p>
              <h2 className="mt-1 text-xl font-bold">2 минутад танилцаарай</h2>
              <p className="mt-1 text-sm text-[#3d5f86] dark:text-[#9eb6d6]">Дэлгүүр сонгох, хайх, бараа үзэх алхам.</p>
            </div>
            <span className="text-sm font-semibold">Хөтөч үзэх</span>
          </article>
          <article className="flex min-h-[144px] flex-col justify-between rounded-md bg-[#fff1e8] px-5 py-4 text-[#7a3412] dark:bg-[#2a1c12] dark:text-[#ffd8bf]">
            <div>
              <p className="text-[11px] font-bold tracking-[0.14em] text-[#ff6a00]">ОНЦЛОХ</p>
              <h2 className="mt-1 text-xl font-bold">Энэ долоо хоногийн сонголт</h2>
              <p className="mt-1 text-sm text-[#9a5833] dark:text-[#e0b089]">Бүртгэлтэй дэлгүүрүүдийн шинэ орлого.</p>
            </div>
            <span className="text-sm font-semibold">Бараа үзэх</span>
          </article>
        </div>
      </section>

      <div className="mt-8">
        <HomeShowcase />
      </div>
      <section className="mt-8">
        <h2 className="flex items-center gap-2 text-base font-bold">
          <span className="h-4 w-1 rounded-full bg-[#ff6a00]" />
          Зарах бараа
        </h2>
        {status === "error" ? (
          <p className="mt-4 text-sm text-muted-foreground">{error}</p>
        ) : status !== "ready" ? (
          <p className="mt-4 text-sm text-muted-foreground">Ачаалж байна</p>
        ) : filtered.length === 0 ? (
          <p className="mt-4 text-sm text-muted-foreground">Тохирох бараа алга.</p>
        ) : (
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {filtered.map((product) => {
              const brand = brands.find((item) => item.slug === product.brandSlug);
              const store = stores.find((item) => item.slug === product.storeSlug);
              return (
                <li key={product.id} className="min-w-0">
                  <ProductCard
                    product={product}
                    brandName={brand?.name ?? product.brandSlug}
                    storeName={store?.name ?? product.storeSlug}
                    tone={store?.color ?? "#444"}
                  />
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </main>
  );
}
