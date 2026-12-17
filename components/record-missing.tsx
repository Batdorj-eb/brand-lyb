import Link from "next/link";
import { SiteHeader } from "@/components/site-header";

export function RecordMissing({ title }: { title: string }) {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-16">
        <h1 className="text-3xl font-black">{title}</h1>
        <Link href="/home" className="mt-6 inline-block text-sm font-semibold text-[#ff6a00]">
          Нүүр лүү буцах
        </Link>
      </main>
    </div>
  );
}
