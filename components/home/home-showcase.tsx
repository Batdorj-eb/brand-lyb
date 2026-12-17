"use client";

import Link from "next/link";
import { weekLabel } from "@/lib/home-data";
import { useCatalog } from "@/lib/catalog";
import { mediaUrl } from "@/lib/media";

export function HomeShowcase() {
  const { brands, currentWeek, status } = useCatalog();
  const featured = brands.filter((brand) => brand.featuredWeek === currentWeek);

  return (
    <section>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <h2 className="text-base font-bold">Энэ 7 хоногийн брэнд</h2>
        <p className="text-xs text-muted-foreground">{currentWeek ? `${weekLabel(currentWeek)} · төлбөртэй байр` : "төлбөртэй байр"}</p>
      </div>
      {status !== "ready" ? (
        <p className="mt-3 text-sm text-muted-foreground">{status === "error" ? "Брэнд ачаалж чадсангүй." : "Ачаалж байна"}</p>
      ) : featured.length === 0 ? (
        <p className="mt-3 text-sm text-muted-foreground">Энэ 7 хоногт төлбөртэй брэнд алга.</p>
      ) : (
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {featured.map((brand) => (
            <li key={brand.slug}>
              <Link href={`/brands/${brand.slug}`} className="block overflow-hidden rounded-md border border-[#ffe0c2] bg-card hover:border-[#ff6a00] dark:border-[#5a3a22]">
                {brand.image ? <img src={mediaUrl(brand.image)} alt="" className="aspect-[4/3] w-full object-cover" /> : null}
                <span className="block px-3 pt-3 text-sm font-black tracking-wide text-foreground">{brand.name}</span>
                <span className="mx-3 mt-2 mb-3 inline-block rounded-full bg-[#fff1e8] px-2 py-0.5 text-[10px] font-bold text-[#c2410c] dark:bg-[#3a2418] dark:text-[#ffb080]">
                  Төлбөртэй
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
