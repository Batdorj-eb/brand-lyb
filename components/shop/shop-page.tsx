import { ShopView } from "@/components/shop/shop-view";

export async function ShopPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ShopView slug={slug} />;
}
