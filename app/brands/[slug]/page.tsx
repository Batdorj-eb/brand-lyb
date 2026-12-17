import type { Metadata } from "next";
import { Suspense } from "react";
import { BrandView } from "@/components/brand/brand-view";

export const metadata: Metadata = {
  title: "Lyb — Брэнд",
};

export default function BrandPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-background" />}>
      <BrandRoute params={params} />
    </Suspense>
  );
}

async function BrandRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <BrandView slug={slug} />;
}
