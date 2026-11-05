import type { Metadata } from "next";
import Link from "next/link";
import { StoreRegisterForm } from "@/components/register/store-register-form";

export const metadata: Metadata = {
  title: "Lyb — Дэлгүүр бүртгүүлэх",
  description: "Өөрийн дэлгүүрээ Lyb-д бүртгүүлэх.",
};

export default function RegisterPage() {
  return (
    <div className="min-h-dvh bg-[#f7f7f7] text-[#222]">
      <header className="border-b border-[#eee] bg-[#2a2a2a] text-white">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-md bg-[#ff6a00] text-base font-black">L</span>
            <span className="text-[18px] font-extrabold tracking-[0.14em]">LYB</span>
          </Link>
          <Link href="/" className="text-sm text-white/80 hover:text-white">
            Буцах
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl px-4 py-8">
        <p className="text-xs font-semibold tracking-[0.14em] text-[#ff6a00]">ДЭЛГҮҮР БҮРТГҮҮЛЭХ</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight">Дэлгүүрийн бүртгэл</h1>
        <p className="mt-2 max-w-xl text-sm leading-6 text-[#666]">
          Дэлгүүрийн нэр, холбоо барих мэдээлэл, ангиллаа бөглөнө үү.
        </p>
        <div className="mt-6">
          <StoreRegisterForm />
        </div>
      </main>
    </div>
  );
}
