export type HomePromo = {
  heroDates: string;
  heroTitle: string;
  heroOffer: string;
  heroNote: string;
  heroImage: string | null;
  tourKicker: string;
  tourTitle: string;
  tourNote: string;
  tourAction: string;
  tourHref: string;
  featuredKicker: string;
  featuredTitle: string;
  featuredNote: string;
  featuredAction: string;
  featuredHref: string;
};

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4001";

export function isExternalHref(href: string) {
  return /^https?:\/\//.test(href);
}

export async function loadHomePromo() {
  const response = await fetch(`${apiUrl}/api/catalog/home`, { cache: "no-store" });
  if (!response.ok) throw new Error("Нүүр уншиж чадсангүй");
  return (await response.json()) as HomePromo;
}
