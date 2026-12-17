import type { Metadata } from "next";
import { Suspense } from "react";
import { SellForm } from "@/components/sell/sell-form";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Lyb — Бараа зарах",
  description: "Дэлгүүрийн барааг брендээр нь байршуулж зарна.",
};

export default function NewProductPage() {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <SiteHeader compact />
      <main className="mx-auto w-full max-w-3xl px-4 py-8">
        <p className="text-xs font-semibold tracking-[0.14em] text-[#ff6a00]">БАРАА ЗАРАХ</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight">Бараа байршуулах</h1>
        <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">Дэлгүүрийн админ бараагаа нэг брендээр бүртгэж, шууд зарна.</p>
        <div className="mt-6">
          <Suspense fallback={null}>
            <SellForm />
          </Suspense>
        </div>
      </main>
    </div>
  );
}
