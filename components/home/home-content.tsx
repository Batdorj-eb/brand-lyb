"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { HomeShowcase } from "@/components/home/home-showcase";
import { PromoCard } from "@/components/home/promo-card";
import { SaleShelf } from "@/components/home/sale-shelf";
import { useCatalog } from "@/lib/catalog";
import { loadHomePromo, type HomePromo } from "@/lib/home-promo";
import { mediaUrl } from "@/lib/media";
import { moreStores, text } from "@/lib/text";

export function HomeContent() {
  const { stores } = useCatalog();
  const featuredStores = stores.slice(0, 4);
  const [promo, setPromo] = useState<HomePromo>({
    heroDates: text.marketplace.dates,
    heroTitle: text.marketplace.heroTitle,
    heroOffer: text.marketplace.heroOffer,
    heroNote: text.marketplace.heroNote,
    heroImage: null,
    tourKicker: text.marketplace.newUser,
    tourTitle: text.marketplace.tourTitle,
    tourNote: text.marketplace.tourNote,
    tourAction: text.marketplace.tourAction,
    tourHref: "",
    featuredKicker: text.marketplace.featuredKicker,
    featuredTitle: text.marketplace.featuredTitle,
    featuredNote: text.marketplace.featuredNote,
    featuredAction: text.marketplace.featuredAction,
    featuredHref: "",
  });

  useEffect(() => {
    loadHomePromo().then(setPromo).catch(() => undefined);
  }, []);

  return (
    <main className="mx-auto w-full max-w-[1200px] px-4 pt-2 pb-12">
      <section className="grid gap-3 lg:grid-cols-[1.75fr_1fr]">
        <article className="relative min-h-[300px] overflow-hidden rounded-md text-white">
          {promo.heroImage ? (
            <img src={mediaUrl(promo.heroImage)} alt="" className="absolute inset-0 h-full w-full object-cover object-[78%_center]" />
          ) : (
            <Image
              src="/banners/hero.jpg"
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 760px, 100vw"
              className="object-cover object-[78%_center]"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/10" />
          <div className="relative px-8 py-8">
            <p className="text-sm font-medium text-white/80">{promo.heroDates}</p>
            <h1 className="mt-3 max-w-md text-4xl font-black tracking-tight sm:text-5xl">
              {promo.heroTitle}
              <span className="mt-1 block text-[#fde68a]">{promo.heroOffer}</span>
            </h1>
            <p className="mt-4 max-w-sm text-sm leading-6 text-white/85">{promo.heroNote}</p>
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
              {stores.length > featuredStores.length ? (
                <li className="text-xs text-white/80">{moreStores(stores.length - featuredStores.length)}</li>
              ) : null}
            </ul>
          </div>
        </article>

        <div className="grid gap-3">
          <PromoCard
            tone="blue"
            kicker={promo.tourKicker}
            title={promo.tourTitle}
            note={promo.tourNote}
            action={promo.tourAction}
            href={promo.tourHref}
          />
          <PromoCard
            tone="warm"
            kicker={promo.featuredKicker}
            title={promo.featuredTitle}
            note={promo.featuredNote}
            action={promo.featuredAction}
            href={promo.featuredHref}
          />
        </div>
      </section>

      <div className="mt-8">
        <HomeShowcase />
      </div>
      <SaleShelf />
    </main>
  );
}
