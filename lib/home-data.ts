export type Store = {
  slug: string;
  name: string;
  mark: string;
  color: string;
  owner: string;
  phone: string;
  email: string;
  about: string;
  image: string | null;
  bankName?: string;
  accountNumber?: string;
};

export type Brand = {
  slug: string;
  name: string;
  featuredWeek: string | null;
  image: string | null;
};

export type Product = {
  id: string;
  name: string;
  price: string;
  storeSlug: string;
  brandSlug: string;
  category: string;
  description: string;
  verified: boolean;
  image: string | null;
};

export const categories = [
  "Электроник",
  "Эмэгтэй хувцас",
  "Эрэгтэй хувцас",
  "Спорт, аялал",
  "Гоо сайхан",
  "Гэр ахуй",
  "Тоглоом",
  "Ном",
];

export const currentWeek = "2026-W50";

export function weekLabel(week: string) {
  const [year, raw] = week.split("-W");
  return `${year} · ${Number(raw)}-р долоо хоног`;
}

export function formatPrice(raw: string) {
  const digits = raw.replace(/[^\d]/g, "");
  if (!digits) return "";
  return `${Number(digits).toLocaleString("en-US")}₮`;
}
