import { text } from "@/lib/text";

export function VerifiedBadge() {
  return (
    <span className="inline-flex items-center rounded-full bg-[#e8f6ee] px-2 py-0.5 text-[10px] font-bold tracking-wide text-[#067647] dark:bg-[#143026] dark:text-[#8dcea8]">
      {text.verified}
    </span>
  );
}
