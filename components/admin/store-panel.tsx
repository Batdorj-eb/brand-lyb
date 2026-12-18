"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ConfirmDialog } from "@/components/admin/confirm-dialog";
import { ImageField } from "@/components/media/image-field";
import { ProductForm } from "@/components/sell/product-form";
import { VerifiedBadge } from "@/components/catalog/verified-badge";
import { ApiError, backend } from "@/lib/backend";
import { useCatalog } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import type { Store } from "@/lib/home-data";
import { text } from "@/lib/text";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type MenuId = "store" | "products";

const menus: { id: MenuId; label: string }[] = [
  { id: "store", label: text.admin.myStore },
  { id: "products", label: text.admin.products },
];

export function StorePanel({ store }: { store: Store }) {
  const [menu, setMenu] = useState<MenuId>("store");

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[220px_minmax(0,1fr)]">
      <nav aria-label="Дэлгүүрийн админ" className="flex gap-1 overflow-x-auto rounded-xl bg-card p-2 ring-1 ring-foreground/10 lg:grid">
        {menus.map((item) => (
          <Button
            key={item.id}
            type="button"
            variant="ghost"
            aria-current={menu === item.id ? "page" : undefined}
            onClick={() => setMenu(item.id)}
            className={cn(
              "shrink-0 justify-start",
              menu === item.id && "bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary",
            )}
          >
            {item.label}
          </Button>
        ))}
      </nav>
      <div className={menu === "store" ? "min-w-0" : "hidden"}>
        <StoreForm store={store} />
      </div>
      <div className={menu === "products" ? "min-w-0" : "hidden"}>
        <ProductDesk store={store} />
      </div>
    </div>
  );
}

function StoreForm({ store }: { store: Store }) {
  const { reload } = useCatalog();
  const [name, setName] = useState(store.name);
  const [ownerName, setOwnerName] = useState(store.owner);
  const [phone, setPhone] = useState(store.phone);
  const [bankName, setBankName] = useState(store.bankName ?? "");
  const [accountNumber, setAccountNumber] = useState(store.accountNumber ?? "");
  const [about, setAbout] = useState(store.about);
  const [image, setImage] = useState(store.image ?? "");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState(false);
  const [ask, setAsk] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAsk(true);
  }

  async function save() {
    setPending(true);
    setError("");
    setNotice("");
    try {
      await backend("/store", {
        method: "PATCH",
        body: JSON.stringify({
          name,
          ownerName,
          phone,
          about,
          image: image || null,
          bankName,
          accountNumber,
        }),
      });
      await reload();
      setNotice("Дэлгүүрийн мэдээлэл шинэчлэгдлээ.");
      setAsk(false);
    } catch (reason) {
      setAsk(false);
      setError(reason instanceof ApiError ? reason.message : "Хадгалж чадсангүй");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10">
      <div className="border-b px-5 py-4">
        <h2 className="text-base font-medium">Дэлгүүр</h2>
        <p className="mt-1 text-sm text-muted-foreground">Нэр, холбоо барих, шилжүүлэг хийх данс.</p>
      </div>
      <div className="grid gap-4 px-5 py-5 sm:grid-cols-2">
        <Field label="Дэлгүүрийн нэр" value={name} onChange={setName} />
        <Field label="Эзэмшигч" value={ownerName} onChange={setOwnerName} />
        <Field label="Утас" value={phone} onChange={setPhone} />
        <Field label="И-мэйл" value={store.email} onChange={() => undefined} readOnly />
        <Field label="Банк" value={bankName} onChange={setBankName} placeholder="Хаан банк" />
        <Field label="Дансны дугаар" value={accountNumber} onChange={setAccountNumber} placeholder="5012345678" />
        <div className="sm:col-span-2">
          <ImageField label="Дэлгүүрийн зураг" value={image} onChange={setImage} />
        </div>
        <div className="grid gap-2 sm:col-span-2">
          <Label htmlFor="store-about">Товч тайлбар</Label>
          <Textarea id="store-about" value={about} onChange={(event) => setAbout(event.target.value)} rows={4} />
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-3 border-t px-5 py-4">
        <Button type="submit" disabled={pending}>
          {pending ? "Хадгалж байна" : "Хадгалах"}
        </Button>
        {error ? <p className="text-sm text-destructive">{error}</p> : null}
        {notice ? <p className="text-sm text-[#067647] dark:text-[#8dcea8]">{notice}</p> : null}
      </div>
      <ConfirmDialog
        open={ask}
        onOpenChange={setAsk}
        message="Дэлгүүрийн мэдээллийг хадгалах уу?"
        confirmLabel="Хадгалах"
        pendingLabel="Хадгалж байна"
        pending={pending}
        onConfirm={() => void save()}
      />
    </form>
  );
}

function Field({
  label,
  value,
  onChange,
  readOnly = false,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  readOnly?: boolean;
  placeholder?: string;
}) {
  const id = label;
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        value={value}
        readOnly={readOnly}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="h-10 read-only:bg-muted"
      />
    </div>
  );
}

function ProductDesk({ store }: { store: Store }) {
  const { products, brands } = useCatalog();
  const mine = products.filter((product) => product.storeSlug === store.slug);

  return (
    <div className="grid gap-4">
      <section className="overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10">
        <div className="border-b px-5 py-4">
          <h2 className="text-base font-medium">Бараа нэмэх</h2>
          <p className="mt-1 text-sm text-muted-foreground">Нэмсэн бараа нүүрэнд шууд гарна.</p>
        </div>
        <div className="px-5 py-5">
          <ProductForm storeName={store.name} stay embedded />
        </div>
      </section>
      <section className="overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10">
        <div className="border-b px-5 py-4">
          <h2 className="text-base font-medium">Миний бараа</h2>
          <p className="mt-1 text-sm text-muted-foreground">{mine.length === 0 ? "Одоогоор бараа байхгүй." : `${mine.length} бараа`}</p>
        </div>
        <Table className="[&_td]:px-5 [&_td]:py-3 [&_th]:px-5">
          <TableHeader>
            <TableRow>
              <TableHead>Нэр</TableHead>
              <TableHead>Брэнд</TableHead>
              <TableHead>Үнэ</TableHead>
              <TableHead>Төлөв</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mine.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="text-muted-foreground">
                  Бараа нэмээгүй байна.
                </TableCell>
              </TableRow>
            ) : null}
            {mine.map((product) => {
              const brand = brands.find((item) => item.slug === product.brandSlug);
              return (
                <TableRow key={product.id}>
                  <TableCell className="font-medium">
                    <Link href={`/products/${product.id}`} className="hover:text-primary">
                      {product.name}
                    </Link>
                  </TableCell>
                  <TableCell>{brand?.name ?? product.brandSlug}</TableCell>
                  <TableCell>{product.price}</TableCell>
                  <TableCell>{product.verified ? <VerifiedBadge /> : <span className="text-muted-foreground">—</span>}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </section>
    </div>
  );
}
