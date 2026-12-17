import type { Metadata } from "next";
import { StoreRegisterForm } from "@/components/register/store-register-form";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Lyb — Дэлгүүр бүртгүүлэх",
  description: "Өөрийн дэлгүүрээ нээж, бараагаа Brand Lyb-ээр зар.",
};

export default function RegisterPage() {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <SiteHeader compact />

      <main className="mx-auto w-full max-w-3xl px-4 py-8">
        <p className="text-xs font-semibold tracking-[0.14em] text-[#ff6a00]">ДЭЛГҮҮР БҮРТГҮҮЛЭХ</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight">Дэлгүүрийн бүртгэл</h1>
        <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
          Дэлгүүр нээсэн хэрэглэгч тухайн дэлгүүрийн админ болно. Нэвтрээд бараа нэмж, дэлгүүрээ тохижуулна.
        </p>
        <div className="mt-6">
          <StoreRegisterForm />
        </div>
      </main>
    </div>
  );
}
