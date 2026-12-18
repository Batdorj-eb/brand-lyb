import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductPage } from "@/components/product/product-page";
import { text } from "@/lib/text";

export const metadata: Metadata = {
  title: text.meta.product,
};

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-background" />}>
      <ProductPage params={params} />
    </Suspense>
  );
}
