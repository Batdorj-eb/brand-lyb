import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopView } from "@/components/shop/shop-view";

export const metadata: Metadata = {
  title: "Lyb — Дэлгүүр",
};

export default function ShopPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-background" />}>
      <ShopRoute params={params} />
    </Suspense>
  );
}

async function ShopRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ShopView slug={slug} />;
}
