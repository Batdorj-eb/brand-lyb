import type { Metadata } from "next";
import { Suspense } from "react";
import { HomeChrome } from "@/components/home/home-chrome";
import { HomeContent } from "@/components/home/home-content";
import { SiteFooter } from "@/components/layout/site-footer";
import { text } from "@/lib/text";

export const metadata: Metadata = {
  title: text.meta.home,
  description: text.meta.homeDescription,
};

export default function MarketplaceHome() {
  return (
    <div className="min-h-full bg-background text-foreground">
      <Suspense fallback={<div className="min-h-dvh bg-background" />}>
        <HomeChrome />
        <HomeContent />
      </Suspense>
      <SiteFooter plain />
    </div>
  );
}
