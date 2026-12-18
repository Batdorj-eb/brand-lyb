import type { Metadata } from "next";
import { Suspense } from "react";
import { BrandPage } from "@/components/brand/brand-page";
import { text } from "@/lib/text";

export const metadata: Metadata = {
  title: text.meta.brand,
};

export default function Page({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-background" />}>
      <BrandPage params={params} />
    </Suspense>
  );
}
