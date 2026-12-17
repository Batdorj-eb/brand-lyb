import type { Metadata } from "next";
import Link from "next/link";
import { LogoMark } from "@/components/logo-mark";
import { ThemeToggle } from "@/components/theme-toggle";

export const metadata: Metadata = {
  title: "Lyb",
  description: "Дэлгүүрээ нээж, бараагаа Brand Lyb-ээр зар.",
};

export default function LandingPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#1f1f1f] text-white">
      <header className="mx-auto flex w-full max-w-5xl items-center px-4 py-5">
        <LogoMark className="h-8 w-auto" />
        <span className="sr-only">LYB</span>
        <div className="ml-auto">
          <ThemeToggle />
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-4 py-10">
        <p className="text-sm text-white/55">Олон дэлгүүр · нэг хаяг</p>
        <h1 className="mt-3 max-w-xl text-4xl font-black tracking-tight sm:text-5xl">Lyb-д тавтай морил</h1>
        <p className="mt-4 max-w-lg text-base leading-7 text-white/75">
          Дэлгүүрээ нээж, бараагаа брендээр нь бүртгээд Brand Lyb-ээр зар. Эсвэл бүртгэлтэй дэлгүүрүүдийн барааг үз.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <Link
            href="/home"
            className="flex min-h-44 flex-col justify-between rounded-2xl bg-white px-6 py-6 text-[#222] transition-colors hover:bg-[#fff4e8] dark:bg-[#262320] dark:text-[#f4f0ea] dark:hover:bg-[#322c26]"
          >
            <span>
              <span className="block text-xs font-semibold tracking-[0.14em] text-[#ff6a00]">ЗОЧЛОХ</span>
              <span className="mt-2 block text-2xl font-bold">Дэлгүүрээр зочлох</span>
            </span>
            <span className="mt-6 text-sm text-[#666] dark:text-[#b7aea3]">Зарах бараа, брэнд, дэлгүүрүүдийг нэг нүүрнээс үзнэ.</span>
          </Link>

          <Link
            href="/register"
            className="flex min-h-44 flex-col justify-between rounded-2xl bg-[#ff6a00] px-6 py-6 text-white transition-colors hover:bg-[#e45f00]"
          >
            <span>
              <span className="block text-xs font-semibold tracking-[0.14em] text-white/80">БҮРТГҮҮЛЭХ</span>
              <span className="mt-2 block text-2xl font-bold">Дэлгүүр бүртгүүлэх</span>
            </span>
            <span className="mt-6 text-sm text-white/85">Дэлгүүр нээгээд бараагаа байршуулж зарна.</span>
          </Link>
        </div>
      </main>
    </div>
  );
}
