import Link from "next/link";
import { isExternalHref } from "@/lib/home-promo";

export function PromoCard({
  kicker,
  title,
  note,
  action,
  href,
  tone,
}: {
  kicker: string;
  title: string;
  note: string;
  action: string;
  href: string;
  tone: "blue" | "warm";
}) {
  const frame =
    tone === "blue"
      ? "bg-[#e8f2ff] text-[#163a63] dark:bg-[#172433] dark:text-[#d7e7ff]"
      : "bg-[#fff1e8] text-[#7a3412] dark:bg-[#2a1c12] dark:text-[#ffd8bf]";
  const kickerTone = tone === "blue" ? "text-[#2563eb] dark:text-[#8eb6ff]" : "text-[#ff6a00]";
  const noteTone = tone === "blue" ? "text-[#3d5f86] dark:text-[#9eb6d6]" : "text-[#9a5833] dark:text-[#e0b089]";
  const className = `flex min-h-[144px] flex-col justify-between rounded-md px-5 py-4 ${frame}`;
  const body = (
    <>
      <div>
        <p className={`text-[11px] font-bold tracking-[0.14em] ${kickerTone}`}>{kicker}</p>
        <h2 className="mt-1 text-xl font-bold">{title}</h2>
        <p className={`mt-1 text-sm ${noteTone}`}>{note}</p>
      </div>
      <span className="text-sm font-semibold">{action}</span>
    </>
  );
  if (!href) return <article className={className}>{body}</article>;
  if (isExternalHref(href)) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={className}>
        {body}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {body}
    </Link>
  );
}
