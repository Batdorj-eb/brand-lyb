import Link from "next/link";
import { LogoMark } from "@/components/layout/logo-mark";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { text } from "@/lib/text";

export function SiteHeader({ compact = false }: { compact?: boolean }) {
  return (
    <header className="border-b border-white/10 bg-[#2a2a2a] text-white dark:bg-[#0e0d0c]">
      <div className={`mx-auto flex h-16 items-center justify-between gap-3 px-4 ${compact ? "max-w-3xl" : "max-w-[1200px]"}`}>
        <Link href="/" className="flex items-center">
          <LogoMark className="h-8 w-auto" />
          <span className="sr-only">{text.mark}</span>
        </Link>
        <ThemeToggle />
      </div>
    </header>
  );
}
