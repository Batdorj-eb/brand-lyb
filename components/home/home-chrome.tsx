"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { categories, shops } from "@/lib/home-data";

const visibleShops = shops.slice(0, 9);
const moreShops = shops.slice(9);

export function HomeChrome() {
  const [category, setCategory] = useState("Бүх ангилал");
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [query, setQuery] = useState("");
  const categoryRef = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      const target = event.target as Node;
      if (categoryRef.current && !categoryRef.current.contains(target)) {
        setCategoryOpen(false);
      }
      if (moreRef.current && !moreRef.current.contains(target)) {
        setMoreOpen(false);
      }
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

  return (
    <div className="bg-white">
      <div className="bg-[#fff4e8] text-[#6b4514]">
        <div className="mx-auto flex h-10 max-w-[1200px] items-center justify-between gap-3 px-4 text-[13px]">
          <p className="truncate">
            Lyb — олон дэлгүүрийг нэг дор. Өөрийн дэлгүүрээ нээж, худалдан авагчдад шууд хүргээрэй.
          </p>
          <Link
            href="/register"
            className="shrink-0 rounded-full bg-[#ff6a00] px-3 py-1 text-xs font-semibold text-white"
          >
            Дэлгүүр үүсгэх
          </Link>
        </div>
      </div>

      <header className="bg-[#2a2a2a] text-white">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center gap-4 px-4">
          <Link href="/home" className="flex shrink-0 items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-md bg-[#ff6a00] text-base font-black">
              L
            </span>
            <span>
              <span className="block text-[18px] font-extrabold leading-none tracking-[0.14em]">
                LYB
              </span>
              <span className="mt-1 hidden text-[11px] leading-none text-white/65 sm:block">
                Олон дэлгүүр · нэг хаяг
              </span>
            </span>
          </Link>

          <div className="hidden items-center gap-2 text-[13px] sm:flex">
            <PinIcon />
            <span>
              <span className="block text-[11px] leading-none text-white/55">Хүргэлт</span>
              <span className="mt-1 block leading-none">Улаанбаатар</span>
            </span>
          </div>

          <div className="ml-auto flex items-center gap-2 text-[13px] whitespace-nowrap sm:gap-3 md:gap-5">
            <HeaderAction className="hidden lg:flex" icon={<GiftIcon />}>
              Найзаа урих
            </HeaderAction>
            <HeaderAction className="hidden lg:flex" icon={<PhoneIcon />}>
              Апп татах
            </HeaderAction>
            <HeaderAction className="hidden md:flex" icon={<GlobeIcon />}>
              Монгол
            </HeaderAction>
            <HeaderAction className="hidden sm:flex">MNT</HeaderAction>
            <HeaderAction icon={<CartIcon />}>
              <span className="hidden sm:inline">Сагс</span>
              <span className="grid h-4 min-w-4 place-items-center rounded-full bg-[#ff6a00] px-1 text-[10px] font-bold">
                0
              </span>
            </HeaderAction>
            <span className="hidden h-4 w-px bg-white/20 sm:block" />
            <button type="button" className="whitespace-nowrap hover:text-white/80">
              Нэвтрэх
            </button>
            <Link href="/register" className="whitespace-nowrap font-semibold text-[#ffb080] hover:text-white">
              Бүртгүүлэх
            </Link>
          </div>
        </div>
      </header>

      <nav aria-label="Бүртгэлтэй дэлгүүрүүд" className="relative z-20 border-b border-[#eee]">
        <div className="no-scrollbar mx-auto flex max-w-[1200px] items-start justify-between gap-1 overflow-x-auto px-3 py-3 lg:overflow-visible">
          <button
            type="button"
            aria-current="page"
            className="flex w-[76px] shrink-0 flex-col items-center gap-1.5 rounded-md px-1 py-1 text-[#ff6a00]"
          >
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#fff1e8]">
              <HomeIcon />
            </span>
            <span className="text-[12px] font-semibold leading-none">Нүүр</span>
          </button>

          {visibleShops.map((shop) => (
            <ShopButton key={shop.slug} shop={shop} />
          ))}

          <div ref={moreRef} className="relative shrink-0">
            <button
              type="button"
              aria-expanded={moreOpen}
              aria-haspopup="true"
              onClick={() => {
                setMoreOpen((open) => !open);
                setCategoryOpen(false);
              }}
              className="flex w-[84px] flex-col items-center gap-1.5 rounded-md px-1 py-1 text-center text-[#444] hover:bg-[#fafafa]"
            >
              <span className="grid h-9 w-9 place-items-center rounded-lg border border-[#e5e5e5] bg-white">
                <MoreIcon />
              </span>
              <span className="text-[12px] leading-tight">Бусад дэлгүүр</span>
            </button>
            {moreOpen ? (
              <div className="absolute right-0 z-30 mt-1 w-64 rounded-lg border border-[#eee] bg-white p-2 shadow-lg">
                <p className="px-2 py-1.5 text-[11px] font-semibold tracking-wide text-[#888] uppercase">
                  Бүртгэлтэй дэлгүүр
                </p>
                <ul>
                  {moreShops.map((shop) => (
                    <li key={shop.slug}>
                      <button
                        type="button"
                        className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-left text-sm hover:bg-[#fafafa]"
                      >
                        <ShopMark shop={shop} />
                        {shop.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </nav>

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 pt-4">
        <form
          className="flex h-12 items-stretch overflow-visible rounded-md border border-[#e4e4e4] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
          onSubmit={(event) => event.preventDefault()}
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
              <ChevronIcon />
            </button>
            {categoryOpen ? (
              <ul
                role="listbox"
                aria-label="Ангилал"
                className="absolute left-0 z-30 mt-1 w-52 rounded-lg border border-[#eee] bg-white py-1 shadow-lg"
              >
                {["Бүх ангилал", ...categories].map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={item === category}
                      onClick={() => {
                        setCategory(item);
                        setCategoryOpen(false);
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
            placeholder="Брэнд, барааны нэр эсвэл холбоос"
            aria-label="Хайлт"
          />

          <button
            type="button"
            aria-label="Зургаар хайх"
            className="hidden w-10 place-items-center text-[#666] hover:text-[#222] sm:grid"
          >
            <CameraIcon />
          </button>
          <button
            type="button"
            className="hidden items-center gap-1.5 px-2 text-[13px] text-[#444] hover:text-[#222] lg:flex"
          >
            <SparkIcon />
            Хайлтын туслах
          </button>
          <button
            type="button"
            className="hidden items-center gap-1.5 border-l border-[#eee] px-3 text-[13px] text-[#444] hover:text-[#222] md:flex"
          >
            <GridIcon />
            Брэндийн сан
          </button>
          <button
            type="submit"
            aria-label="Хайх"
            className="grid w-12 shrink-0 place-items-center bg-[#2a2a2a] text-white hover:bg-black"
          >
            <SearchIcon />
          </button>
        </form>

        <div className="no-scrollbar flex gap-x-5 gap-y-2 overflow-x-auto py-3 text-[13px] text-[#666]">
          {categories.map((item) => (
            <button key={item} type="button" className="shrink-0 hover:text-[#ff6a00]">
              {item}
            </button>
          ))}
          <button type="button" className="shrink-0 font-medium text-[#333] hover:text-[#ff6a00]">
            Бусад ангилал
          </button>
        </div>
      </div>
    </div>
  );
}

function HeaderAction({
  children,
  icon,
  className = "",
}: {
  children: ReactNode;
  icon?: ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      className={`items-center gap-1.5 text-white/90 hover:text-white ${className || "flex"}`}
    >
      {icon}
      {children}
    </button>
  );
}

function ShopButton({ shop }: { shop: (typeof shops)[number] }) {
  return (
    <button
      type="button"
      className="flex w-[84px] shrink-0 flex-col items-center gap-1.5 rounded-md px-1 py-1 text-[#444] hover:bg-[#fafafa]"
    >
      <ShopMark shop={shop} />
      <span className="max-w-[80px] truncate text-[12px] leading-none">{shop.name}</span>
    </button>
  );
}

function ShopMark({ shop }: { shop: (typeof shops)[number] }) {
  return (
    <span
      className="grid h-9 w-9 place-items-center rounded-lg text-[13px] font-bold text-white"
      style={{ backgroundColor: shop.color }}
    >
      {shop.mark}
    </span>
  );
}

function PinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="10" r="2.2" fill="currentColor" />
    </svg>
  );
}

function GiftIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="10" width="18" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M3 14h18M12 10v10M12 10c-2-4-6-4-6 0h6Zm0 0c2-4 6-4 6 0h-6Z" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="7" y="2.5" width="10" height="19" rx="2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M11 18.5h2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M3.5 12h17M12 3.5c2.4 2.6 2.4 14.4 0 17M12 3.5c-2.4 2.6-2.4 14.4 0 17" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 6h2.2l1.4 10.2a1.5 1.5 0 0 0 1.5 1.3h8.4a1.5 1.5 0 0 0 1.5-1.2L20.5 9H7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="10" cy="20" r="1.2" fill="currentColor" />
      <circle cx="17" cy="20" r="1.2" fill="currentColor" />
    </svg>
  );
}

function HomeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z" fill="#ff6a00" />
    </svg>
  );
}

function MoreIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <circle cx="6" cy="12" r="1.6" />
      <circle cx="12" cy="12" r="1.6" />
      <circle cx="18" cy="12" r="1.6" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function CameraIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M8 7.5 9.2 5h5.6L16 7.5H19a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9.5a2 2 0 0 1 2-2h3Z" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="13" r="3" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="#ff6a00" aria-hidden="true">
      <path d="M12 2.5 13.8 9 20.5 12 13.8 15 12 21.5 10.2 15 3.5 12 10.2 9 12 2.5Z" />
    </svg>
  );
}

function GridIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4" y="4" width="6.5" height="6.5" rx="1" stroke="currentColor" strokeWidth="1.7" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1" stroke="currentColor" strokeWidth="1.7" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1" stroke="currentColor" strokeWidth="1.7" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="2" />
      <path d="m16 16 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
