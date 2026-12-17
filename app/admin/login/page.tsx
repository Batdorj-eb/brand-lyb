import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginForm } from "@/components/admin/login-form";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Lyb — Админ нэвтрэх",
};

export default function AdminLoginPage() {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <SiteHeader compact />
      <main className="mx-auto w-full max-w-md px-4 py-10">
        <p className="text-xs font-semibold tracking-[0.14em] text-[#ff6a00]">ХАМГААЛАГДСАН</p>
        <h1 className="mt-2 text-3xl font-black">Админ нэвтрэх</h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Системийн админ платформыг бүхэлд нь харна. Дэлгүүрийн админ зөвхөн өөрийн дэлгүүрээ засна.
        </p>
        <div className="mt-6">
          <Suspense fallback={null}>
            <LoginForm />
          </Suspense>
        </div>
      </main>
    </div>
  );
}
