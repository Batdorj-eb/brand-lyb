import { BrandView } from "@/components/brand/brand-view";

export async function BrandPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <BrandView slug={slug} />;
}
