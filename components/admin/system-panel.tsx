"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { ImageField } from "@/components/image-field";
import { VerifiedBadge } from "@/components/verified-badge";
import { ApiError, backend } from "@/lib/backend";
import { useCatalog } from "@/lib/catalog";
import { categories, weekLabel } from "@/lib/home-data";

type Page<T> = {
  page: number;
  pageSize: number;
  total: number;
  items: T[];
};

type MenuId = "stores" | "users" | "products" | "brands" | "featured" | "logs" | "authentic";

type StoreItem = {
  id: string;
  name: string;
  owner: string;
  phone: string;
  email: string;
  slug: string;
  about: string;
  image: string | null;
};

type UserItem = {
  id: string;
  name: string;
  email: string;
  role: string;
  storeName: string | null;
  createdAt: string;
};

type ProductItem = {
  id: string;
  name: string;
  price: string;
  brandName: string;
  brandSlug: string;
  storeName: string;
  category: string;
  description: string;
  verified: boolean;
  image: string | null;
};

type BrandItem = {
  id: string;
  name: string;
  slug: string;
  featuredWeek: string | null;
  image: string | null;
};

type LogItem = {
  id: string;
  detail: string;
  createdAt: string;
  actorName: string | null;
  actorEmail: string | null;
  actorRole: string | null;
};

const menus: { id: MenuId; label: string }[] = [
  { id: "stores", label: "Дэлгүүр" },
  { id: "users", label: "Хэрэглэгч" },
  { id: "products", label: "Бараа" },
  { id: "brands", label: "Брэнд" },
  { id: "featured", label: "Онцлох" },
  { id: "logs", label: "Log" },
  { id: "authentic", label: "Authentic баталгаа" },
];

const when = new Intl.DateTimeFormat("mn-MN", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
  timeZone: "Asia/Ulaanbaatar",
});

const fieldClass = "mt-1.5 h-11 w-full rounded-lg border border-[#e4e4e4] px-3 outline-none focus:border-[#ff6a00]";

export function SystemPanel({ selfId }: { selfId: string }) {
  const [menu, setMenu] = useState<MenuId>("stores");

  return (
    <div className="grid gap-4 md:grid-cols-[220px_1fr] md:items-start">
      <aside className="rounded-md bg-white p-2">
        <nav aria-label="Системийн админ" className="grid gap-1">
          {menus.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-current={menu === item.id ? "page" : undefined}
              onClick={() => setMenu(item.id)}
              className="rounded-md px-3 py-2 text-left text-sm hover:bg-[#fafafa] aria-[current=page]:bg-[#fff1e8] aria-[current=page]:font-semibold aria-[current=page]:text-[#ff6a00]"
            >
              {item.label}
            </button>
          ))}
        </nav>
      </aside>
      <section className="min-w-0">
        {menu === "stores" ? <StoreList key="stores" /> : null}
        {menu === "users" ? <UserList key="users" selfId={selfId} /> : null}
        {menu === "products" ? <ProductList key="products" /> : null}
        {menu === "brands" ? <BrandList key="brands" /> : null}
        {menu === "featured" ? <FeaturedList key="featured" /> : null}
        {menu === "logs" ? <LogList key="logs" /> : null}
        {menu === "authentic" ? <AuthenticList key="authentic" /> : null}
      </section>
    </div>
  );
}

function useListRefresh() {
  const { reload } = useCatalog();
  const [tick, setTick] = useState(0);
  async function refresh() {
    await reload();
    setTick((value) => value + 1);
  }
  return { tick, refresh };
}

function StoreList() {
  const { tick, refresh } = useListRefresh();
  const [editing, setEditing] = useState<StoreItem | null>(null);
  const [error, setError] = useState("");

  return (
    <div>
      {editing ? (
        <StoreEditor
          key={editing.id}
          item={editing}
          onClose={() => setEditing(null)}
          onSaved={async () => {
            setEditing(null);
            await refresh();
          }}
        />
      ) : null}
      <ActionError message={error} />
      <PagedList<StoreItem>
        title="Дэлгүүр"
        path="/admin/stores"
        empty="Дэлгүүр алга."
        reloadKey={tick}
        render={(item) => (
          <Row
            title={item.name}
            meta={`${item.owner} · ${item.phone} · ${item.email}`}
            href={`/shops/${item.slug}`}
            extra={
              <RowActions
                onEdit={() => {
                  setError("");
                  setEditing(item);
                }}
                onDelete={() =>
                  void runDelete(
                    `/admin/stores/${item.id}`,
                    `«${item.name}» дэлгүүрийг устгах уу? Бараа болон дэлгүүрийн админ хамт устана.`,
                    setError,
                    async () => {
                      if (editing?.id === item.id) setEditing(null);
                      await refresh();
                    },
                  )
                }
              />
            }
          />
        )}
      />
    </div>
  );
}

function UserList({ selfId }: { selfId: string }) {
  const { tick, refresh } = useListRefresh();
  const [editing, setEditing] = useState<UserItem | null>(null);
  const [error, setError] = useState("");

  return (
    <div>
      {editing ? (
        <UserEditor
          key={editing.id}
          item={editing}
          onClose={() => setEditing(null)}
          onSaved={async () => {
            setEditing(null);
            await refresh();
          }}
        />
      ) : null}
      <ActionError message={error} />
      <PagedList<UserItem>
        title="Хэрэглэгч"
        path="/admin/users"
        empty="Хэрэглэгч алга."
        reloadKey={tick}
        render={(item) => (
          <Row
            title={item.name}
            meta={`${item.email} · ${roleLabel(item.role)}${item.storeName ? ` · ${item.storeName}` : ""} · ${when.format(new Date(item.createdAt))}`}
            extra={
              <RowActions
                onEdit={() => {
                  setError("");
                  setEditing(item);
                }}
                onDelete={
                  item.id === selfId
                    ? undefined
                    : () =>
                        void runDelete(
                          `/admin/users/${item.id}`,
                          item.storeName
                            ? `«${item.name}» хэрэглэгч, «${item.storeName}» дэлгүүр болон барааг устгах уу?`
                            : `«${item.name}» хэрэглэгчийг устгах уу?`,
                          setError,
                          async () => {
                            if (editing?.id === item.id) setEditing(null);
                            await refresh();
                          },
                        )
                }
              />
            }
          />
        )}
      />
    </div>
  );
}

function ProductList() {
  return <ProductSection title="Бараа" path="/admin/products" empty="Бараа алга." />;
}

function AuthenticList() {
  const { tick, refresh } = useListRefresh();
  const [editing, setEditing] = useState<ProductItem | null>(null);
  const [error, setError] = useState("");

  async function verify(id: string) {
    setError("");
    try {
      await backend(`/admin/products/${id}/verify`, { method: "POST" });
      await refresh();
    } catch (reason) {
      setError(reason instanceof ApiError ? reason.message : "Баталгаажуулж чадсангүй");
    }
  }

  return (
    <div>
      {editing ? (
        <ProductEditor
          key={editing.id}
          item={editing}
          onClose={() => setEditing(null)}
          onSaved={async () => {
            setEditing(null);
            await refresh();
          }}
        />
      ) : null}
      <ActionError message={error} />
      <PagedList<ProductItem>
        title="Authentic баталгаа"
        path="/admin/authentic"
        empty="Бараа алга."
        reloadKey={tick}
        note="Тэмдэг авах нь заавал биш. Баталсан бараа илүү найдвартай харагдана."
        render={(item) => (
          <Row
            title={item.name}
            href={`/products/${item.id}`}
            meta={`${item.brandName} · ${item.storeName} · ${item.price}`}
            extra={
              <div className="flex flex-wrap items-center gap-2">
                {item.verified ? (
                  <VerifiedBadge />
                ) : (
                  <button
                    type="button"
                    onClick={() => void verify(item.id)}
                    className="h-9 shrink-0 rounded-full bg-[#222] px-4 text-sm font-semibold text-white hover:bg-black"
                  >
                    Authentic гэж батлах
                  </button>
                )}
                <RowActions
                  onEdit={() => {
                    setError("");
                    setEditing(item);
                  }}
                  onDelete={() =>
                    void runDelete(`/admin/products/${item.id}`, `«${item.name}» барааг устгах уу?`, setError, async () => {
                      if (editing?.id === item.id) setEditing(null);
                      await refresh();
                    })
                  }
                />
              </div>
            }
          />
        )}
      />
    </div>
  );
}

function ProductSection({ title, path, empty }: { title: string; path: string; empty: string }) {
  const { tick, refresh } = useListRefresh();
  const [editing, setEditing] = useState<ProductItem | null>(null);
  const [error, setError] = useState("");

  return (
    <div>
      {editing ? (
        <ProductEditor
          key={editing.id}
          item={editing}
          onClose={() => setEditing(null)}
          onSaved={async () => {
            setEditing(null);
            await refresh();
          }}
        />
      ) : null}
      <ActionError message={error} />
      <PagedList<ProductItem>
        title={title}
        path={path}
        empty={empty}
        reloadKey={tick}
        render={(item) => (
          <Row
            title={item.name}
            href={`/products/${item.id}`}
            meta={`${item.brandName} · ${item.storeName} · ${item.category} · ${item.price}`}
            extra={
              <div className="flex flex-wrap items-center gap-2">
                {item.verified ? <VerifiedBadge /> : null}
                <RowActions
                  onEdit={() => {
                    setError("");
                    setEditing(item);
                  }}
                  onDelete={() =>
                    void runDelete(`/admin/products/${item.id}`, `«${item.name}» барааг устгах уу?`, setError, async () => {
                      if (editing?.id === item.id) setEditing(null);
                      await refresh();
                    })
                  }
                />
              </div>
            }
          />
        )}
      />
    </div>
  );
}

function BrandList() {
  const { tick, refresh } = useListRefresh();
  const [editing, setEditing] = useState<BrandItem | null>(null);
  const [error, setError] = useState("");

  return (
    <div>
      {editing ? (
        <BrandEditor
          key={editing.id}
          item={editing}
          onClose={() => setEditing(null)}
          onSaved={async () => {
            setEditing(null);
            await refresh();
          }}
        />
      ) : null}
      <ActionError message={error} />
      <PagedList<BrandItem>
        title="Брэнд"
        path="/admin/brands"
        empty="Брэнд алга."
        reloadKey={tick}
        render={(item) => (
          <Row
            title={item.name}
            href={`/brands/${item.slug}`}
            meta={item.featuredWeek ? `Онцлох · ${weekLabel(item.featuredWeek)}` : "Онцлоогүй"}
            extra={
              <RowActions
                onEdit={() => {
                  setError("");
                  setEditing(item);
                }}
                onDelete={() =>
                  void runDelete(
                    `/admin/brands/${item.id}`,
                    `«${item.name}» брэндийг устгах уу? Энэ брэндийн бараа хамт устана.`,
                    setError,
                    async () => {
                      if (editing?.id === item.id) setEditing(null);
                      await refresh();
                    },
                  )
                }
              />
            }
          />
        )}
      />
    </div>
  );
}

function FeaturedList() {
  const { tick, refresh } = useListRefresh();
  const [editing, setEditing] = useState<BrandItem | null>(null);
  const [error, setError] = useState("");

  return (
    <div>
      {editing ? (
        <FeaturedEditor
          key={editing.id}
          item={editing}
          onClose={() => setEditing(null)}
          onSaved={async () => {
            setEditing(null);
            await refresh();
          }}
        />
      ) : null}
      <ActionError message={error} />
      <PagedList<BrandItem>
        title="Онцлох"
        path="/admin/featured"
        empty="Онцлох брэнд алга."
        reloadKey={tick}
        render={(item) => (
          <Row
            title={item.name}
            href={`/brands/${item.slug}`}
            meta={`Төлбөртэй · ${weekLabel(item.featuredWeek ?? "")}`}
            extra={
              <RowActions
                onEdit={() => {
                  setError("");
                  setEditing(item);
                }}
                onDelete={() =>
                  void runDelete(
                    `/admin/featured/${item.id}`,
                    `«${item.name}» брэндийг онцлохоос хасах уу? Брэнд өөрөө үлдэнэ.`,
                    setError,
                    async () => {
                      if (editing?.id === item.id) setEditing(null);
                      await refresh();
                    },
                  )
                }
              />
            }
          />
        )}
      />
    </div>
  );
}

function LogList() {
  const { tick, refresh } = useListRefresh();
  const [editing, setEditing] = useState<LogItem | null>(null);
  const [error, setError] = useState("");

  return (
    <div>
      {editing ? (
        <LogEditor
          key={editing.id}
          item={editing}
          onClose={() => setEditing(null)}
          onSaved={async () => {
            setEditing(null);
            await refresh();
          }}
        />
      ) : null}
      <ActionError message={error} />
      <PagedList<LogItem>
        title="Log"
        path="/admin/logs"
        empty="Үйлдэл бүртгэгдээгүй байна."
        reloadKey={tick}
        render={(item) => (
          <Row
            title={item.detail}
            meta={`${when.format(new Date(item.createdAt))} · ${item.actorName ?? "Систем"}${item.actorRole ? ` · ${roleLabel(item.actorRole)}` : ""}${item.actorEmail ? ` · ${item.actorEmail}` : ""}`}
            extra={
              <RowActions
                onEdit={() => {
                  setError("");
                  setEditing(item);
                }}
                onDelete={() =>
                  void runDelete(`/admin/logs/${item.id}`, "Энэ логийг устгах уу?", setError, async () => {
                    if (editing?.id === item.id) setEditing(null);
                    await refresh();
                  })
                }
              />
            }
          />
        )}
      />
    </div>
  );
}

function StoreEditor({ item, onClose, onSaved }: { item: StoreItem; onClose: () => void; onSaved: () => Promise<void> }) {
  const [name, setName] = useState(item.name);
  const [ownerName, setOwnerName] = useState(item.owner);
  const [phone, setPhone] = useState(item.phone);
  const [email, setEmail] = useState(item.email);
  const [about, setAbout] = useState(item.about);
  const [image, setImage] = useState(item.image ?? "");
  return (
    <Editor
      title={`${item.name} засах`}
      onClose={onClose}
      onSubmit={() =>
        backend(`/admin/stores/${item.id}`, {
          method: "PATCH",
          body: JSON.stringify({ name, ownerName, phone, email, about, image: image || null }),
        })
      }
      onSaved={onSaved}
    >
      <TextField label="Дэлгүүрийн нэр" value={name} onChange={setName} />
      <TextField label="Эзэмшигч" value={ownerName} onChange={setOwnerName} />
      <TextField label="Утас" value={phone} onChange={setPhone} />
      <TextField label="И-мэйл" value={email} onChange={setEmail} />
      <ImageField label="Дэлгүүрийн зураг" value={image} onChange={setImage} />
      <label className="block text-sm sm:col-span-2">
        <span className="font-medium">Товч тайлбар</span>
        <textarea value={about} onChange={(event) => setAbout(event.target.value)} rows={3} className="mt-1.5 w-full rounded-lg border border-[#e4e4e4] px-3 py-2 outline-none focus:border-[#ff6a00]" />
      </label>
    </Editor>
  );
}

function UserEditor({ item, onClose, onSaved }: { item: UserItem; onClose: () => void; onSaved: () => Promise<void> }) {
  const [name, setName] = useState(item.name);
  const [email, setEmail] = useState(item.email);
  return (
    <Editor
      title={`${item.name} засах`}
      onClose={onClose}
      onSubmit={() => backend(`/admin/users/${item.id}`, { method: "PATCH", body: JSON.stringify({ name, email }) })}
      onSaved={onSaved}
    >
      <TextField label="Нэр" value={name} onChange={setName} />
      <TextField label="И-мэйл" value={email} onChange={setEmail} />
    </Editor>
  );
}

function ProductEditor({ item, onClose, onSaved }: { item: ProductItem; onClose: () => void; onSaved: () => Promise<void> }) {
  const { brands } = useCatalog();
  const [name, setName] = useState(item.name);
  const [price, setPrice] = useState(item.price);
  const [category, setCategory] = useState(item.category);
  const [brandSlug, setBrandSlug] = useState(item.brandSlug);
  const [description, setDescription] = useState(item.description);
  const [verified, setVerified] = useState(item.verified);
  const [image, setImage] = useState(item.image ?? "");
  const options = brands.some((brand) => brand.slug === item.brandSlug)
    ? brands
    : [{ slug: item.brandSlug, name: item.brandName, featuredWeek: null }, ...brands];
  const categoryOptions = categories.includes(category) ? categories : [category, ...categories];

  return (
    <Editor
      title={`«${item.name}» засах`}
      onClose={onClose}
      onSubmit={() =>
        backend(`/admin/products/${item.id}`, {
          method: "PATCH",
          body: JSON.stringify({ name, price, category, description, brandSlug, verified, image: image || null }),
        })
      }
      onSaved={onSaved}
    >
      <TextField label="Барааны нэр" value={name} onChange={setName} />
      <TextField label="Үнэ" value={price} onChange={setPrice} />
      <label className="block text-sm">
        <span className="font-medium">Ангилал</span>
        <select value={category} onChange={(event) => setCategory(event.target.value)} className={fieldClass}>
          {categoryOptions.map((entry) => (
            <option key={entry} value={entry}>
              {entry}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-sm">
        <span className="font-medium">Брэнд</span>
        <select value={brandSlug} onChange={(event) => setBrandSlug(event.target.value)} className={fieldClass}>
          {options.map((brand) => (
            <option key={brand.slug} value={brand.slug}>
              {brand.name}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-sm sm:col-span-2">
        <span className="font-medium">Тайлбар</span>
        <textarea value={description} onChange={(event) => setDescription(event.target.value)} rows={3} className="mt-1.5 w-full rounded-lg border border-[#e4e4e4] px-3 py-2 outline-none focus:border-[#ff6a00]" />
      </label>
      <ImageField label="Барааны зураг" value={image} onChange={setImage} />
      <label className="flex items-center gap-2 text-sm sm:col-span-2">
        <input type="checkbox" checked={verified} onChange={(event) => setVerified(event.target.checked)} />
        <span className="font-medium">Authentic баталгаатай</span>
      </label>
    </Editor>
  );
}

function BrandEditor({ item, onClose, onSaved }: { item: BrandItem; onClose: () => void; onSaved: () => Promise<void> }) {
  const [name, setName] = useState(item.name);
  const [featuredWeek, setFeaturedWeek] = useState(item.featuredWeek ?? "");
  const [image, setImage] = useState(item.image ?? "");
  return (
    <Editor
      title={`${item.name} засах`}
      onClose={onClose}
      onSubmit={() =>
        backend(`/admin/brands/${item.id}`, {
          method: "PATCH",
          body: JSON.stringify({ name, featuredWeek, image: image || null }),
        })
      }
      onSaved={onSaved}
    >
      <TextField label="Брэндийн нэр" value={name} onChange={setName} />
      <TextField label="Онцлох долоо хоног" value={featuredWeek} onChange={setFeaturedWeek} placeholder="2026-W50" />
      <ImageField label="Брэндийн зураг" value={image} onChange={setImage} />
      <p className="text-sm text-[#666] sm:col-span-2">Хоосон орхивол онцлохоос хасагдана. Хэлбэр: 2026-W50.</p>
    </Editor>
  );
}

function FeaturedEditor({ item, onClose, onSaved }: { item: BrandItem; onClose: () => void; onSaved: () => Promise<void> }) {
  const [featuredWeek, setFeaturedWeek] = useState(item.featuredWeek ?? "");
  return (
    <Editor
      title={`${item.name} онцлох`}
      onClose={onClose}
      onSubmit={() => backend(`/admin/featured/${item.id}`, { method: "PATCH", body: JSON.stringify({ featuredWeek }) })}
      onSaved={onSaved}
    >
      <TextField label="Долоо хоног" value={featuredWeek} onChange={setFeaturedWeek} placeholder="2026-W50" />
    </Editor>
  );
}

function LogEditor({ item, onClose, onSaved }: { item: LogItem; onClose: () => void; onSaved: () => Promise<void> }) {
  const [detail, setDetail] = useState(item.detail);
  return (
    <Editor
      title="Лог засах"
      onClose={onClose}
      onSubmit={() => backend(`/admin/logs/${item.id}`, { method: "PATCH", body: JSON.stringify({ detail }) })}
      onSaved={onSaved}
    >
      <label className="block text-sm sm:col-span-2">
        <span className="font-medium">Бичлэг</span>
        <textarea value={detail} onChange={(event) => setDetail(event.target.value)} rows={3} className="mt-1.5 w-full rounded-lg border border-[#e4e4e4] px-3 py-2 outline-none focus:border-[#ff6a00]" />
      </label>
    </Editor>
  );
}

function Editor({
  title,
  onClose,
  onSubmit,
  onSaved,
  children,
}: {
  title: string;
  onClose: () => void;
  onSubmit: () => Promise<unknown>;
  onSaved: () => Promise<void>;
  children: ReactNode;
}) {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    try {
      await onSubmit();
      await onSaved();
    } catch (reason) {
      setError(reason instanceof ApiError ? reason.message : "Хадгалж чадсангүй");
      setPending(false);
    }
  }

  return (
    <form onSubmit={(event) => void submit(event)} className="mb-4 rounded-md bg-white p-4">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-black">{title}</h3>
        <button type="button" onClick={onClose} className="text-sm font-semibold text-[#666] hover:text-[#222]">
          Болих
        </button>
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">{children}</div>
      {error ? <p className="mt-3 text-sm text-[#dc2626]">{error}</p> : null}
      <button type="submit" disabled={pending} className="mt-4 h-10 rounded-full bg-[#222] px-5 text-sm font-semibold text-white hover:bg-black disabled:opacity-60">
        {pending ? "Хадгалж байна" : "Хадгалах"}
      </button>
    </form>
  );
}

function TextField({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="block text-sm">
      <span className="font-medium">{label}</span>
      <input value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} className={fieldClass} />
    </label>
  );
}

function RowActions({ onEdit, onDelete }: { onEdit: () => void; onDelete?: () => void }) {
  return (
    <div className="flex shrink-0 gap-2">
      <button type="button" onClick={onEdit} className="h-9 rounded-full border border-[#ddd] bg-white px-4 text-sm font-semibold hover:border-[#ff6a00]">
        Засах
      </button>
      {onDelete ? (
        <button type="button" onClick={onDelete} className="h-9 rounded-full border border-[#fecaca] bg-white px-4 text-sm font-semibold text-[#dc2626] hover:bg-[#fef2f2]">
          Устгах
        </button>
      ) : null}
    </div>
  );
}

function ActionError({ message }: { message: string }) {
  if (!message) return null;
  return <p className="mb-3 text-sm text-[#dc2626]">{message}</p>;
}

async function runDelete(path: string, message: string, setError: (value: string) => void, after: () => Promise<void>) {
  if (!window.confirm(message)) return;
  setError("");
  try {
    await backend(path, { method: "DELETE" });
    await after();
  } catch (reason) {
    setError(reason instanceof ApiError ? reason.message : "Устгаж чадсангүй");
  }
}

function roleLabel(role: string) {
  if (role === "system_admin") return "системийн админ";
  if (role === "store_admin") return "дэлгүүрийн админ";
  return role;
}

function PagedList<T extends { id: string }>({
  title,
  path,
  empty,
  note,
  reloadKey = 0,
  render,
}: {
  title: string;
  path: string;
  empty: string;
  note?: string;
  reloadKey?: number;
  render: (item: T) => ReactNode;
}) {
  const [page, setPage] = useState(1);
  const [data, setData] = useState<Page<T> | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    backend<Page<T>>(`${path}?page=${page}`)
      .then((next) => {
        if (!active) return;
        setData(next);
        setError("");
      })
      .catch((reason: unknown) => {
        if (!active) return;
        setError(reason instanceof Error ? reason.message : "Уншиж чадсангүй");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [page, path, reloadKey]);

  useEffect(() => {
    if (!data) return;
    const count = Math.max(1, Math.ceil(data.total / data.pageSize));
    if (page > count) setPage(count);
  }, [data, page]);

  const total = data?.total ?? 0;
  const pageCount = Math.max(1, Math.ceil(total / (data?.pageSize ?? 10)));
  const from = total === 0 ? 0 : (page - 1) * (data?.pageSize ?? 10) + 1;
  const to = Math.min(page * (data?.pageSize ?? 10), total);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="text-lg font-black">{title}</h2>
          {note ? <p className="mt-1 text-sm text-[#666]">{note}</p> : null}
        </div>
        <p className="text-xs text-[#888]">{loading ? "Ачаалж байна" : `${from}–${to} / ${total}`}</p>
      </div>
      {error ? <p className="mt-3 text-sm text-[#dc2626]">{error}</p> : null}
      <ul className="mt-4 divide-y divide-[#eee] rounded-md bg-white">
        {!loading && data && data.items.length === 0 ? <li className="px-4 py-6 text-sm text-[#777]">{empty}</li> : null}
        {(data?.items ?? []).map((item) => (
          <li key={item.id}>{render(item)}</li>
        ))}
      </ul>
      <div className="mt-4 flex items-center justify-between gap-3">
        <button
          type="button"
          disabled={page <= 1 || loading}
          onClick={() => setPage((current) => Math.max(1, current - 1))}
          className="h-9 rounded-full border border-[#ddd] bg-white px-4 text-sm font-semibold disabled:opacity-40"
        >
          Өмнөх
        </button>
        <p className="text-sm text-[#666]">
          {page} / {pageCount}
        </p>
        <button
          type="button"
          disabled={page >= pageCount || loading}
          onClick={() => setPage((current) => current + 1)}
          className="h-9 rounded-full border border-[#ddd] bg-white px-4 text-sm font-semibold disabled:opacity-40"
        >
          Дараах
        </button>
      </div>
    </div>
  );
}

function Row({ title, meta, href, extra }: { title: string; meta: string; href?: string; extra?: ReactNode }) {
  const name = href ? (
    <Link href={href} className="font-semibold hover:text-[#ff6a00]">
      {title}
    </Link>
  ) : (
    <p className="font-semibold">{title}</p>
  );
  return (
    <div className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        {name}
        <p className="mt-1 text-sm text-[#666]">{meta}</p>
      </div>
      {extra}
    </div>
  );
}
