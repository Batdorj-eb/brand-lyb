import { text } from "@/lib/text";

export function SiteFooter({ plain = false }: { plain?: boolean }) {
  return (
    <footer className={plain ? "border-t border-border bg-card" : "border-t border-[#e4dfd8] dark:border-white/10"}>
      <div
        className={`mx-auto flex flex-col gap-1 px-4 py-6 text-sm sm:flex-row sm:items-center sm:justify-between ${plain ? "max-w-[1200px] text-muted-foreground" : "max-w-[1120px] text-[#8a8178] dark:text-[#b7aea3]"}`}
      >
        <p>{text.footer}</p>
        <p>{text.copyright}</p>
      </div>
    </footer>
  );
}
