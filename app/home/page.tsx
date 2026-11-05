import type { Metadata } from "next";
import { HomeChrome } from "@/components/home/home-chrome";
import { HomeContent } from "@/components/home/home-content";

export const metadata: Metadata = {
  title: "Lyb — Нүүр",
  description: "Бүртгэлтэй дэлгүүрүүдийг нэг дор цуглуулсан онлайн талбар.",
};

export default function MarketplaceHome() {
  return (
    <div className="min-h-full bg-[#f7f7f7] text-[#222]">
      <HomeChrome />
      <HomeContent />
      <footer className="border-t border-[#eee] bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-1 px-4 py-6 text-sm text-[#777] sm:flex-row sm:items-center sm:justify-between">
          <p>Lyb — бүртгэлтэй дэлгүүрүүдийг нэгтгэсэн онлайн талбар.</p>
          <p>© 2026 Lyb</p>
        </div>
      </footer>
    </div>
  );
}
