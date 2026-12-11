import Link from "next/link";

export function SiteHeader({ compact = false }: { compact?: boolean }) {
  return (
    <header className="border-b border-[#eee] bg-[#2a2a2a] text-white">
      <div className={`mx-auto flex h-16 items-center justify-between gap-3 px-4 ${compact ? "max-w-3xl" : "max-w-[1200px]"}`}>
        <Link href="/home" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-[#ff6a00] text-base font-black">L</span>
          <span className="text-[18px] font-extrabold tracking-[0.14em]">LYB</span>
        </Link>
        <nav className="flex items-center gap-3 text-sm sm:gap-4">
          <Link href="/products/new" className="font-semibold text-[#ffb080] hover:text-white">
            Бараа зарах
          </Link>
          <Link href="/register" className="hidden text-white/80 hover:text-white sm:inline">
            Дэлгүүр нээх
          </Link>
        </nav>
      </div>
    </header>
  );
}
