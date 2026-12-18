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
  featuredFrom?: string | null;
  featuredUntil?: string | null;
};

export type Brand = {
  slug: string;
  name: string;
  featuredFrom: string | null;
  featuredUntil: string | null;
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
  featuredFrom?: string | null;
  featuredUntil?: string | null;
};

export const emptyStores: Store[] = [];
export const emptyBrands: Brand[] = [];
export const emptyProducts: Product[] = [];
