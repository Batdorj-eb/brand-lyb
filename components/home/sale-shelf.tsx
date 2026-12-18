"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCatalog } from "@/lib/catalog";
import { filterCatalog, homePath } from "@/lib/catalog-view";
import { mediaUrl } from "@/lib/media";
import { text } from "@/lib/text";

const pageSize = 12;

export function SaleShelf() {
  const router = useRouter();
  const params = useSearchParams();
  const { products, brands, stores, categories, status, error } = useCatalog();
  const query = params.get("q") ?? "";
  const urlCategory = params.get("category") ?? "";
  const stocked = categories.filter((name) => products.some((product) => product.category === name));
  const active = urlCategory || stocked[0] || "";
  const [page, setPage] = useState(0);
  const matched = status === "ready" ? filterCatalog(products, brands, stores, query, active) : [];
  const pageCount = Math.max(1, Math.ceil(matched.length / pageSize));
  const safePage = Math.min(page, pageCount - 1);
  const visible = matched.slice(safePage * pageSize, safePage * pageSize + pageSize);

  useEffect(() => {
    setPage(0);
  }, [active, query]);

  function choose(name: string) {
    setPage(0);
    router.push(homePath(query, name, text.allCategories), { scroll: false });
  }

  return (
    <section className="mt-8">
      <h2 className="text-base font-bold">{text.marketplace.forSale}</h2>
      <div className="no-scrollbar mt-4 flex gap-1 overflow-x-auto" role="tablist" aria-label={text.category}>
        {categories.map((name) => {
          const selected = name === active;
          return (
            <button
              key={name}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => choose(name)}
              className={
                selected
                  ? "shrink-0 rounded-full bg-[#ff6a00] px-4 py-1 text-sm font-semibold text-white"
                  : "shrink-0 rounded-full px-4 py-1 text-sm text-muted-foreground hover:text-[#ff6a00]"
              }
            >
              {name}
            </button>
          );
        })}
      </div>
      {status === "error" ? (
        <p className="mt-4 text-sm text-muted-foreground">{error}</p>
      ) : status !== "ready" ? (
        <p className="mt-4 text-sm text-muted-foreground">{text.loading}</p>
      ) : matched.length === 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">{query ? text.marketplace.noMatch : text.emptyCategory}</p>
      ) : (
        <div className="relative mt-4">
          {pageCount > 1 ? (
            <button
              type="button"
              aria-label="Өмнөх"
              disabled={safePage === 0}
              onClick={() => setPage(safePage - 1)}
              className="absolute z-10 grid h-8 w-8 place-items-center rounded-full border border-border bg-card text-lg text-foreground shadow disabled:opacity-60"
              style={{ left: -6, top: "34%" }}
            >
              ‹
            </button>
          ) : null}
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {visible.map((product) => {
              const store = stores.find((item) => item.slug === product.storeSlug);
              return (
                <li key={product.id} className="min-w-0">
                  <article className="flex h-full flex-col bg-card p-2">
                    <Link href={`/products/${product.id}`} className="block">
                      {product.image ? (
                        <img src={mediaUrl(product.image)} alt={product.name} className="aspect-square w-full rounded-md object-cover" />
                      ) : (
                        <span
                          className="grid aspect-square place-items-center rounded-md text-2xl font-black text-white"
                          style={{ backgroundColor: store?.color ?? "#444" }}
                        >
                          {product.name.slice(0, 1)}
                        </span>
                      )}
                      <span className="mt-2 line-clamp-2 block min-h-10 text-xs leading-5 text-foreground/80">{product.name}</span>
                    </Link>
                    <p className="mt-auto pt-1 text-sm font-bold text-[#ff6a00]">{product.price}</p>
                  </article>
                </li>
              );
            })}
          </ul>
          {pageCount > 1 ? (
            <button
              type="button"
              aria-label="Дараах"
              disabled={safePage >= pageCount - 1}
              onClick={() => setPage(safePage + 1)}
              className="absolute z-10 grid h-8 w-8 place-items-center rounded-full border border-border bg-card text-lg text-foreground shadow disabled:opacity-60"
              style={{ right: -6, top: "34%" }}
            >
              ›
            </button>
          ) : null}
        </div>
      )}
    </section>
  );
}
