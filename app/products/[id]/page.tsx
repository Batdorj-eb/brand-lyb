import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductView } from "@/components/product/product-view";

export const metadata: Metadata = {
  title: "Lyb — Бараа",
};

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-background" />}>
      <ProductRoute params={params} />
    </Suspense>
  );
}

async function ProductRoute({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ProductView id={id} />;
}
