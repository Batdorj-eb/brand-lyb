"use client";

import { SiteHeader } from "@/components/site-header";
import { useCatalog } from "@/lib/catalog";

export function CatalogStatus() {
  const { status, error } = useCatalog();
  return (
    <div className="min-h-dvh bg-[#f7f7f7] text-[#222]">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-16">
        <p className="text-sm text-[#555]">{status === "error" ? error : "Ачаалж байна"}</p>
      </main>
    </div>
  );
}
