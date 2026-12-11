"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ImageField } from "@/components/image-field";
import { ProductForm } from "@/components/sell/product-form";
import { VerifiedBadge } from "@/components/verified-badge";
import { ApiError, backend } from "@/lib/backend";
import { useCatalog } from "@/lib/catalog";
import type { Store } from "@/lib/home-data";

export function StorePanel({ store }: { store: Store }) {
  const { products, brands, reload } = useCatalog();
  const [name, setName] = useState(store.name);
  const [ownerName, setOwnerName] = useState(store.owner);
  const [phone, setPhone] = useState(store.phone);
  const [about, setAbout] = useState(store.about);
  const [image, setImage] = useState(store.image ?? "");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState(false);
  const mine = products.filter((product) => product.storeSlug === store.slug);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    setNotice("");
    try {
      await backend("/store", {
        method: "PATCH",
        body: JSON.stringify({ name, ownerName, phone, about, image: image || null }),
      });
      await reload();
      setNotice("Дэлгүүрийн мэдээлэл шинэчлэгдлээ.");
    } catch (reason) {
      setError(reason instanceof ApiError ? reason.message : "Хадгалж чадсангүй");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="grid gap-8">
      <section>
        <h2 className="text-lg font-black">Дэлгүүр тохижуулах</h2>
        <form onSubmit={onSubmit} className="mt-4 rounded-2xl border border-[#eee] bg-white p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Дэлгүүрийн нэр" value={name} onChange={setName} />
            <Field label="Эзэмшигч" value={ownerName} onChange={setOwnerName} />
            <Field label="Утас" value={phone} onChange={setPhone} />
            <Field label="И-мэйл" value={store.email} onChange={() => undefined} readOnly />
            <div className="sm:col-span-2">
              <ImageField label="Дэлгүүрийн зураг" value={image} onChange={setImage} />
            </div>
            <label className="block text-sm sm:col-span-2">
              <span className="font-medium">Товч тайлбар</span>
              <textarea value={about} onChange={(event) => setAbout(event.target.value)} rows={4} className="mt-1.5 w-full rounded-lg border border-[#e4e4e4] px-3 py-2 outline-none focus:border-[#ff6a00]" />
            </label>
          </div>
          {error ? <p className="mt-4 text-sm text-[#dc2626]">{error}</p> : null}
          {notice ? <p className="mt-4 text-sm font-medium text-[#067647]">{notice}</p> : null}
          <button type="submit" disabled={pending} className="mt-4 h-11 rounded-full bg-[#222] px-6 text-sm font-semibold text-white hover:bg-black disabled:opacity-60">
            {pending ? "Хадгалж байна" : "Хадгалах"}
          </button>
        </form>
      </section>

      <section>
        <h2 className="text-lg font-black">Бараа нэмэх</h2>
        <div className="mt-4">
          <ProductForm storeName={name} stay />
        </div>
      </section>

      <section>
        <h2 className="text-lg font-black">Миний бараа</h2>
        {mine.length === 0 ? <p className="mt-3 text-sm text-[#777]">Одоогоор бараа байхгүй.</p> : null}
        <ul className="mt-4 divide-y divide-[#eee] rounded-md bg-white">
          {mine.map((product) => {
            const brand = brands.find((item) => item.slug === product.brandSlug);
            return (
              <li key={product.id} className="flex items-center justify-between gap-3 px-4 py-3">
                <div>
                  <Link href={`/products/${product.id}`} className="font-semibold hover:text-[#ff6a00]">
                    {product.name}
                  </Link>
                  <p className="mt-1 text-sm text-[#666]">
                    {brand?.name ?? product.brandSlug} · {product.price}
                  </p>
                </div>
                {product.verified ? <VerifiedBadge /> : null}
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  readOnly = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  readOnly?: boolean;
}) {
  return (
    <label className="block text-sm">
      <span className="font-medium">{label}</span>
      <input
        value={value}
        readOnly={readOnly}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1.5 h-11 w-full rounded-lg border border-[#e4e4e4] px-3 outline-none read-only:bg-[#fafafa] read-only:text-[#777] focus:border-[#ff6a00]"
      />
    </label>
  );
}
