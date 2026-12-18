"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ConfirmDialog } from "@/components/admin/confirm-dialog";
import { ImageField } from "@/components/media/image-field";
import { ApiError, backend } from "@/lib/backend";
import { useCatalog } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/home-data";

export function ProductForm({ storeName, stay = false, embedded = false }: { storeName: string; stay?: boolean; embedded?: boolean }) {
  const router = useRouter();
  const { brands, categories, reload } = useCatalog();
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [brandSlug, setBrandSlug] = useState("");
  const [newBrandName, setNewBrandName] = useState("");
  const [image, setImage] = useState("");
  const [newBrandImage, setNewBrandImage] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState(false);
  const [ask, setAsk] = useState(false);

  useEffect(() => {
    if (!brandSlug && brands[0]) setBrandSlug(brands[0].slug);
  }, [brandSlug, brands]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formatted = formatPrice(price);
    if (!name.trim() || !formatted || !category) {
      setError("Барааны нэр, үнэ, ангиллаа бөглөнө үү.");
      return;
    }
    if (brandSlug === "__new" && !newBrandName.trim()) {
      setError("Шинэ брэндийн нэрийг оруулна уу.");
      return;
    }
    setError("");
    setNotice("");
    setAsk(true);
  }

  async function create() {
    const formatted = formatPrice(price);
    setPending(true);
    try {
      const data = await backend<{ product: Product }>("/store/products", {
        method: "POST",
        body: JSON.stringify({
          name,
          price: formatted,
          category,
          description,
          brandSlug: brandSlug === "__new" ? "" : brandSlug,
          newBrandName: brandSlug === "__new" ? newBrandName : "",
          image: image || null,
          newBrandImage: brandSlug === "__new" ? newBrandImage || null : null,
        }),
      });
      await reload();
      if (stay) {
        setName("");
        setPrice("");
        setCategory("");
        setDescription("");
        setNewBrandName("");
        setImage("");
        setNewBrandImage("");
        setNotice("Бараа нэмэгдлээ.");
        setAsk(false);
        setPending(false);
        return;
      }
      setAsk(false);
      router.push(`/products/${data.product.id}`);
    } catch (reason) {
      setAsk(false);
      setPending(false);
      setError(reason instanceof ApiError ? reason.message : "Бараа нэмж чадсангүй");
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className={embedded ? "" : "rounded-2xl border border-border bg-card p-6 sm:p-8"}>
      <p className="text-sm text-muted-foreground">
        Дэлгүүр: <span className="font-semibold text-foreground">{storeName}</span>
      </p>
      <div className="mt-4 grid gap-4">
        <label className="block text-sm">
          <span className="font-medium">Барааны нэр</span>
          <input value={name} onChange={(event) => setName(event.target.value)} className="mt-1.5 h-11 w-full rounded-lg border border-input bg-background px-3 text-foreground outline-none focus:border-primary" />
        </label>
        <label className="block text-sm">
          <span className="font-medium">Үнэ</span>
          <input value={price} onChange={(event) => setPrice(event.target.value)} inputMode="numeric" placeholder="89000" className="mt-1.5 h-11 w-full rounded-lg border border-input bg-background px-3 text-foreground outline-none focus:border-primary" />
        </label>
        <label className="block text-sm">
          <span className="font-medium">Ангилал</span>
          <select value={category} onChange={(event) => setCategory(event.target.value)} className="mt-1.5 h-11 w-full rounded-lg border border-input bg-background px-3 text-foreground outline-none focus:border-primary">
            <option value="">Ангилал сонгох</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          <span className="font-medium">Брэнд</span>
          <select value={brandSlug || "__new"} onChange={(event) => setBrandSlug(event.target.value)} className="mt-1.5 h-11 w-full rounded-lg border border-input bg-background px-3 text-foreground outline-none focus:border-primary">
            {brands.map((brand) => (
              <option key={brand.slug} value={brand.slug}>
                {brand.name}
              </option>
            ))}
            <option value="__new">Шинэ брэнд бүртгэх</option>
          </select>
        </label>
        {brandSlug === "__new" ? (
          <>
            <label className="block text-sm">
              <span className="font-medium">Шинэ брэндийн нэр</span>
              <input value={newBrandName} onChange={(event) => setNewBrandName(event.target.value)} className="mt-1.5 h-11 w-full rounded-lg border border-input bg-background px-3 text-foreground outline-none focus:border-primary" />
            </label>
            <ImageField label="Брэндийн зураг" value={newBrandImage} onChange={setNewBrandImage} />
          </>
        ) : null}
        <ImageField label="Барааны зураг" value={image} onChange={setImage} />
        <label className="block text-sm">
          <span className="font-medium">Тайлбар</span>
          <textarea value={description} onChange={(event) => setDescription(event.target.value)} rows={4} className="mt-1.5 w-full rounded-lg border border-input bg-background px-3 py-2 text-foreground outline-none focus:border-primary" />
        </label>
      </div>
      {error ? <p className="mt-4 text-sm text-[#dc2626]">{error}</p> : null}
      {notice ? <p className="mt-4 text-sm font-medium text-[#067647] dark:text-[#8dcea8]">{notice}</p> : null}
      <button type="submit" disabled={pending} className="mt-4 h-11 rounded-full bg-[#ff6a00] px-6 text-sm font-semibold text-white hover:bg-[#e45f00] disabled:opacity-60">
        {pending ? "Хадгалж байна" : "Нэмэх"}
      </button>
      <ConfirmDialog
        open={ask}
        onOpenChange={setAsk}
        message="Бараа нэмэх үү?"
        confirmLabel="Нэмэх"
        pendingLabel="Хадгалж байна"
        pending={pending}
        onConfirm={() => void create()}
      />
    </form>
  );
}
