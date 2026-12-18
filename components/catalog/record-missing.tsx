import Link from "next/link";
import { SiteHeader } from "@/components/layout/site-header";
import { text } from "@/lib/text";

export function RecordMissing({ title }: { title: string }) {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-16">
        <h1 className="text-3xl font-black">{title}</h1>
        <Link href="/" className="mt-6 inline-block text-sm font-semibold text-[#ff6a00]">
          {text.backHome}
        </Link>
      </main>
    </div>
  );
}
