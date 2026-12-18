import Link from "next/link";
import { VerifiedBadge } from "@/components/catalog/verified-badge";
import type { Product } from "@/lib/home-data";
import { mediaUrl } from "@/lib/media";

export function ProductCard({
  product,
  brandName,
  storeName,
  tone,
}: {
  product: Product;
  brandName: string;
  storeName: string;
  tone: string;
}) {
  return (
    <article className="flex h-full flex-col rounded-md bg-card p-2 ring-1 ring-foreground/5 dark:ring-white/10">
      <Link href={`/products/${product.id}`} className="block">
        {product.image ? (
          <img src={mediaUrl(product.image)} alt={product.name} className="aspect-square w-full rounded-md object-cover" />
        ) : (
          <span
            className="grid aspect-square place-items-center rounded-md text-2xl font-black text-white"
            style={{ backgroundColor: tone }}
          >
            {brandName.slice(0, 1)}
          </span>
        )}
        <span className="mt-2 line-clamp-2 block min-h-10 text-xs leading-5 text-foreground/80">{product.name}</span>
      </Link>
      <div className="mt-1 flex flex-wrap items-center gap-1.5">
        <Link href={`/brands/${product.brandSlug}`} className="truncate text-[11px] font-semibold text-[#ff6a00]">
          {brandName}
        </Link>
        {product.verified ? <VerifiedBadge /> : null}
      </div>
      <Link href={`/shops/${product.storeSlug}`} className="mt-1 truncate text-[11px] text-muted-foreground">
        {storeName}
      </Link>
      <p className="mt-auto pt-1 text-sm font-bold text-foreground">{product.price}</p>
    </article>
  );
}
