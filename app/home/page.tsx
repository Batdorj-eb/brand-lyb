import type { Metadata } from "next";
import { Suspense } from "react";
import { HomeChrome } from "@/components/home/home-chrome";
import { HomeContent } from "@/components/home/home-content";

export const metadata: Metadata = {
  title: "Lyb — Нүүр",
  description: "Дэлгүүрүүд бараагаа брендээр нь зардаг Brand Lyb нүүр.",
};

export default function MarketplaceHome() {
  return (
    <div className="min-h-full bg-[#f7f7f7] text-[#222]">
      <Suspense fallback={<div className="min-h-dvh bg-[#f7f7f7]" />}>
        <HomeChrome />
        <HomeContent />
      </Suspense>
      <footer className="border-t border-[#eee] bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-1 px-4 py-6 text-sm text-[#777] sm:flex-row sm:items-center sm:justify-between">
          <p>Lyb — дэлгүүрүүд бараагаа нэг платформоор зарна.</p>
          <p>© 2026 Lyb</p>
        </div>
      </footer>
    </div>
  );
}
