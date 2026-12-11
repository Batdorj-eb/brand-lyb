"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { categories } from "@/lib/home-data";
import { useCatalog } from "@/lib/catalog";
import { mediaUrl } from "@/lib/media";

export function HomeChrome() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { stores } = useCatalog();
  const category = searchParams.get("category") ?? "Бүх ангилал";
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const categoryRef = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);
  const visibleShops = stores.slice(0, 9);
  const moreShops = stores.slice(9);

  useEffect(() => {
    setQuery(searchParams.get("q") ?? "");
  }, [searchParams]);

  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      const target = event.target as Node;
      if (categoryRef.current && !categoryRef.current.contains(target)) setCategoryOpen(false);
      if (moreRef.current && !moreRef.current.contains(target)) setMoreOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setCategoryOpen(false);
        setMoreOpen(false);
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  function pushFilters(next: { q?: string; category?: string }) {
    const params = new URLSearchParams();
    const q = (next.q ?? query).trim();
    const nextCategory = next.category ?? category;
    if (q) params.set("q", q);
    if (nextCategory && nextCategory !== "Бүх ангилал") params.set("category", nextCategory);
    router.push(params.size ? `/home?${params}` : "/home");
  }

  return (
    <div className="bg-white">
      <div className="bg-[#fff4e8] text-[#6b4514]">
        <div className="mx-auto flex h-10 max-w-[1200px] items-center justify-between gap-3 px-4 text-[13px]">
          <p className="truncate">Brand Lyb — дэлгүүрээ нээж, бараагаа зар.</p>
          <Link href="/register" className="shrink-0 rounded-full bg-[#ff6a00] px-3 py-1 text-xs font-semibold text-white">
            Дэлгүүр үүсгэх
          </Link>
        </div>
      </div>

      <header className="bg-[#2a2a2a] text-white">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center gap-4 px-4">
          <Link href="/home" className="flex shrink-0 items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-md bg-[#ff6a00] text-base font-black">L</span>
            <span>
              <span className="block text-[18px] font-extrabold leading-none tracking-[0.14em]">LYB</span>
              <span className="mt-1 hidden text-[11px] leading-none text-white/65 sm:block">Олон дэлгүүр · нэг хаяг</span>
            </span>
          </Link>
          <div className="ml-auto flex items-center gap-3 text-[13px] sm:gap-5">
            <Link href="/products/new" className="font-semibold text-[#ffb080] hover:text-white">
              Бараа зарах
            </Link>
            <Link href="/register" className="hidden hover:text-white/80 sm:inline">
              Дэлгүүр нээх
            </Link>
          </div>
        </div>
      </header>

      <nav aria-label="Бүртгэлтэй дэлгүүрүүд" className="relative z-20 border-b border-[#eee]">
        <div className="no-scrollbar mx-auto flex max-w-[1200px] items-start gap-1 overflow-x-auto px-3 py-3 lg:overflow-visible">
          <Link
            href="/home"
            aria-current="page"
            className="flex w-[76px] shrink-0 flex-col items-center gap-1.5 rounded-md px-1 py-1 text-[#ff6a00]"
          >
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#fff1e8] text-sm font-black">Н</span>
            <span className="text-[12px] font-semibold leading-none">Нүүр</span>
          </Link>
          {visibleShops.map((shop) => (
            <Link
              key={shop.slug}
              href={`/shops/${shop.slug}`}
              className="flex w-[84px] shrink-0 flex-col items-center gap-1.5 rounded-md px-1 py-1 text-[#444] hover:bg-[#fafafa]"
            >
              <ShopMark mark={shop.mark} color={shop.color} image={shop.image} />
              <span className="max-w-[80px] truncate text-[12px] leading-none">{shop.name}</span>
            </Link>
          ))}
          {moreShops.length > 0 ? (
            <div ref={moreRef} className="relative shrink-0">
              <button
                type="button"
                aria-expanded={moreOpen}
                onClick={() => {
                  setMoreOpen((open) => !open);
                  setCategoryOpen(false);
                }}
                className="flex w-[84px] flex-col items-center gap-1.5 rounded-md px-1 py-1 text-[#444] hover:bg-[#fafafa]"
              >
                <span className="grid h-9 w-9 place-items-center rounded-lg border border-[#e5e5e5] text-xs font-bold">···</span>
                <span className="text-[12px] leading-tight">Бусад дэлгүүр</span>
              </button>
              {moreOpen ? (
                <div className="absolute right-0 z-30 mt-1 w-64 rounded-lg border border-[#eee] bg-white p-2 shadow-lg">
                  <ul>
                    {moreShops.map((shop) => (
                      <li key={shop.slug}>
                        <Link
                          href={`/shops/${shop.slug}`}
                          className="flex items-center gap-2 rounded-md px-2 py-2 text-sm hover:bg-[#fafafa]"
                          onClick={() => setMoreOpen(false)}
                        >
                          <ShopMark mark={shop.mark} color={shop.color} image={shop.image} />
                          {shop.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </nav>

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 pt-4">
        <form
          className="flex h-12 items-stretch overflow-visible rounded-md border border-[#e4e4e4] bg-white"
          onSubmit={(event) => {
            event.preventDefault();
            pushFilters({ q: query, category });
          }}
        >
          <div ref={categoryRef} className="relative shrink-0">
            <button
              type="button"
              aria-expanded={categoryOpen}
              aria-haspopup="listbox"
              onClick={() => {
                setCategoryOpen((open) => !open);
                setMoreOpen(false);
              }}
              className="flex h-full items-center gap-2 border-r border-[#eee] px-3 text-sm text-[#333]"
            >
              <span className="max-w-28 truncate sm:max-w-none">{category}</span>
              <span aria-hidden="true">▾</span>
            </button>
            {categoryOpen ? (
              <ul role="listbox" aria-label="Ангилал" className="absolute left-0 z-30 mt-1 max-h-80 w-52 overflow-auto rounded-lg border border-[#eee] bg-white py-1 shadow-lg">
                {["Бүх ангилал", ...categories].map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={item === category}
                      onClick={() => {
                        setCategoryOpen(false);
                        pushFilters({ q: query, category: item });
                      }}
                      className="flex w-full px-3 py-2 text-left text-sm hover:bg-[#fff4e8] aria-selected:font-semibold aria-selected:text-[#ff6a00]"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="min-w-0 flex-1 px-3 text-sm outline-none placeholder:text-[#aaa]"
            placeholder="Брэнд, барааны нэр эсвэл дэлгүүр"
            aria-label="Хайлт"
          />
          <button type="submit" className="grid w-12 shrink-0 place-items-center bg-[#2a2a2a] text-sm font-semibold text-white hover:bg-black">
            Хайх
          </button>
        </form>
        <div className="no-scrollbar flex gap-x-5 gap-y-2 overflow-x-auto py-3 text-[13px] text-[#666]">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => pushFilters({ q: query, category: item === category ? "Бүх ангилал" : item })}
              className={`shrink-0 hover:text-[#ff6a00] ${item === category ? "font-semibold text-[#ff6a00]" : ""}`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function ShopMark({ mark, color, image }: { mark: string; color: string; image: string | null }) {
  if (image) return <img src={mediaUrl(image)} alt="" className="h-9 w-9 rounded-lg object-cover" />;
  return (
    <span className="grid h-9 w-9 place-items-center rounded-lg text-[13px] font-bold text-white" style={{ backgroundColor: color }}>
      {mark}
    </span>
  );
}
