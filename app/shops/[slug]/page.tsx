import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopPage } from "@/components/shop/shop-page";
import { text } from "@/lib/text";

export const metadata: Metadata = {
  title: text.meta.shop,
};

export default function Page({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-background" />}>
      <ShopPage params={params} />
    </Suspense>
  );
}
