"use client";

import { createContext, Fragment, useContext, useEffect, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { ConfirmDialog } from "@/components/admin/confirm-dialog";
import { HomeManager } from "@/components/admin/home-manager";
import { ImageField } from "@/components/media/image-field";
import { ApiError, backend } from "@/lib/backend";
import { useCatalog } from "@/lib/catalog";
import { accessLabel, childIds, roleLabel } from "@/lib/admin";
import { formatLogTime, rangeLabel } from "@/lib/format";
import { mediaUrl } from "@/lib/media";
import { text } from "@/lib/text";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

type Page<T> = {
  page: number;
  pageSize: number;
  total: number;
  items: T[];
};

type MenuId = "home" | "stores" | "users" | "admins" | "categories" | "products" | "brands" | "featured" | "logs" | "authentic";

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

type AccessLevel = "full" | "readonly";

type UserItem = {
  id: string;
  name: string;
  email: string;
  role: string;
  access: AccessLevel;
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
  storeNames: string;
  featuredFrom: string | null;
  featuredUntil: string | null;
  image: string | null;
};

type FeatureKind = "product" | "brand" | "store";

type FeaturedItem = {
  id: string;
  kind: FeatureKind;
  targetId: string;
  name: string;
  href: string;
  featuredFrom: string;
  featuredUntil: string;
};

const featureKindLabel: Record<FeatureKind, string> = {
  product: "Бараа",
  brand: "Брэнд",
  store: "Дэлгүүр",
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
  { id: "home", label: text.admin.manage },
  { id: "stores", label: "Дэлгүүр" },
  { id: "users", label: "Дэлгүүр эзэмшигч" },
  { id: "admins", label: "Админ" },
  { id: "categories", label: "Ангилал" },
  { id: "products", label: "Бараа" },
  { id: "brands", label: "Брэнд" },
  { id: "featured", label: "Онцлох" },
  { id: "logs", label: "Log" },
  { id: "authentic", label: "Authentic" },
];

const WriteContext = createContext(true);

function useCanWrite() {
  return useContext(WriteContext);
}

export function SystemPanel({ selfId, access }: { selfId: string; access: AccessLevel }) {
  const [menu, setMenu] = useState<MenuId>("stores");

  return (
    <WriteContext.Provider value={access === "full"}>
    <div className="grid items-start gap-4 lg:grid-cols-[220px_minmax(0,1fr)]">
      <nav aria-label="Системийн админ" className="flex gap-1 overflow-x-auto rounded-xl bg-card p-2 ring-1 ring-foreground/10 lg:grid">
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
      <section className="min-w-0">
        {menu === "home" ? <HomeManager canWrite={access === "full"} /> : null}
        {menu === "stores" ? <StoreList key="stores" /> : null}
        {menu === "users" ? <UserList key="users" selfId={selfId} role="store_admin" title="Дэлгүүр эзэмшигч" /> : null}
        {menu === "admins" ? <UserList key="admins" selfId={selfId} role="system_admin" title="Админ" /> : null}
        {menu === "categories" ? <CategoryList key="categories" /> : null}
        {menu === "products" ? <ProductList key="products" /> : null}
        {menu === "brands" ? <BrandList key="brands" /> : null}
        {menu === "featured" ? <FeaturedList key="featured" /> : null}
        {menu === "logs" ? <LogList key="logs" /> : null}
        {menu === "authentic" ? <AuthenticList key="authentic" /> : null}
      </section>
    </div>
    </WriteContext.Provider>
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

  return (
    <>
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
      <PagedTable<StoreItem>
        title="Дэлгүүр"
        path="/admin/stores"
        empty="Дэлгүүр алга."
        reloadKey={tick}
        columns={["Нэр", "Эзэмшигч", "Утас", "И-мэйл", ""]}
        renderRow={(item) => (
          <TableRow>
            <TableCell className="font-medium">
              <Link href={`/shops/${item.slug}`} className="hover:text-primary">
                {item.name}
              </Link>
            </TableCell>
            <TableCell>{item.owner}</TableCell>
            <TableCell>{item.phone}</TableCell>
            <TableCell className="max-w-48 truncate">{item.email}</TableCell>
            <TableCell className="text-right">
              <RowActions
                onEdit={() => setEditing(item)}
                message={`«${item.name}» дэлгүүрийг устгах уу? Бараа болон дэлгүүрийн админ хамт устана.`}
                onDelete={async () => {
                  await remove(`/admin/stores/${item.id}`);
                  if (editing?.id === item.id) setEditing(null);
                  await refresh();
                }}
              />
            </TableCell>
          </TableRow>
        )}
      />
    </>
  );
}

function UserList({
  selfId,
  role,
  title,
}: {
  selfId: string;
  role: "store_admin" | "system_admin";
  title: string;
}) {
  const { tick, refresh } = useListRefresh();
  const [editing, setEditing] = useState<UserItem | null>(null);
  const owners = role === "store_admin";
  const canWrite = useCanWrite();
  const [creating, setCreating] = useState(false);

  return (
    <>
      {editing ? (
        <UserEditor
          key={editing.id}
          item={editing}
          withAccess={!owners}
          onClose={() => setEditing(null)}
          onSaved={async () => {
            setEditing(null);
            await refresh();
          }}
        />
      ) : null}
      {creating ? (
        <AdminCreate
          onClose={() => setCreating(false)}
          onSaved={async () => {
            setCreating(false);
            await refresh();
          }}
        />
      ) : null}
      <PagedTable<UserItem>
        title={title}
        path={`/admin/users?role=${role}`}
        empty={owners ? "Дэлгүүр эзэмшигч алга." : "Админ алга."}
        reloadKey={tick}
        action={
          !owners && canWrite ? (
            <Button type="button" size="sm" onClick={() => setCreating(true)}>
              Админ нэмэх
            </Button>
          ) : null
        }
        columns={owners ? ["Нэр", "И-мэйл", "Дэлгүүр", "Бүртгэсэн", ""] : ["Нэр", "И-мэйл", "Зэрэглэл", "Бүртгэсэн", ""]}
        renderRow={(item) => (
          <TableRow>
            <TableCell className="font-medium">{item.name}</TableCell>
            <TableCell className="max-w-48 truncate">{item.email}</TableCell>
            {owners ? (
              <TableCell>{item.storeName ?? "—"}</TableCell>
            ) : (
              <TableCell>
                <Badge variant={item.access === "readonly" ? "secondary" : "default"}>{accessLabel(item.access, text.admin.full, text.admin.readonly)}</Badge>
              </TableCell>
            )}
            <TableCell className="whitespace-nowrap text-muted-foreground">{formatLogTime(item.createdAt)}</TableCell>
            <TableCell className="text-right">
              <RowActions
                onEdit={() => setEditing(item)}
                message={
                  item.storeName
                    ? `«${item.name}» хэрэглэгч, «${item.storeName}» дэлгүүр болон барааг устгах уу?`
                    : `«${item.name}» хэрэглэгчийг устгах уу?`
                }
                onDelete={
                  item.id === selfId
                    ? undefined
                    : async () => {
                        await remove(`/admin/users/${item.id}`);
                        if (editing?.id === item.id) setEditing(null);
                        await refresh();
                      }
                }
              />
            </TableCell>
          </TableRow>
        )}
      />
    </>
  );
}

function ProductList() {
  return <ProductSection title="Бараа" path="/admin/products" empty="Бараа алга." />;
}

function AuthenticList() {
  const { tick, refresh } = useListRefresh();
  const [editing, setEditing] = useState<ProductItem | null>(null);
  const [error, setError] = useState("");
  const [ask, setAsk] = useState<ProductItem | null>(null);
  const [pending, setPending] = useState(false);
  const canWrite = useCanWrite();

  async function verify(id: string) {
    setError("");
    setPending(true);
    try {
      await backend(`/admin/products/${id}/verify`, { method: "POST" });
      setAsk(null);
      await refresh();
    } catch (reason) {
      setError(reason instanceof ApiError ? reason.message : "Баталгаажуулж чадсангүй");
    } finally {
      setPending(false);
    }
  }

  return (
    <>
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
      <PagedTable<ProductItem>
        title="Authentic баталгаа"
        path="/admin/authentic"
        empty="Бараа алга."
        note="Тэмдэг авах нь заавал биш. Баталсан бараа илүү найдвартай харагдана."
        error={error}
        reloadKey={tick}
        columns={["Бараа", "Брэнд", "Дэлгүүр", "Үнэ", "Төлөв", ""]}
        renderRow={(item) => (
          <TableRow>
            <TableCell className="font-medium">
              <Link href={`/products/${item.id}`} className="hover:text-primary">
                {item.name}
              </Link>
            </TableCell>
            <TableCell>{item.brandName}</TableCell>
            <TableCell>{item.storeName}</TableCell>
            <TableCell>{item.price}</TableCell>
            <TableCell>
              {item.verified ? (
                <Badge>Authentic</Badge>
              ) : canWrite ? (
                <Button type="button" size="sm" onClick={() => { setError(""); setAsk(item); }}>
                  Батлах
                </Button>
              ) : (
                <span className="text-muted-foreground">—</span>
              )}
            </TableCell>
            <TableCell className="text-right">
              <RowActions
                onEdit={() => setEditing(item)}
                message={`«${item.name}» барааг устгах уу?`}
                onDelete={async () => {
                  await remove(`/admin/products/${item.id}`);
                  if (editing?.id === item.id) setEditing(null);
                  await refresh();
                }}
              />
            </TableCell>
          </TableRow>
        )}
      />
      <ConfirmDialog
        open={ask !== null}
        onOpenChange={(open) => {
          if (!open) setAsk(null);
        }}
        message={ask ? `«${ask.name}» бараанд Authentic тэмдэг өгөх үү?` : ""}
        confirmLabel="Батлах"
        pendingLabel="Хадгалж байна"
        pending={pending}
        error={error}
        onConfirm={() => {
          if (ask) void verify(ask.id);
        }}
      />
    </>
  );
}

function ProductSection({ title, path, empty }: { title: string; path: string; empty: string }) {
  const { tick, refresh } = useListRefresh();
  const [editing, setEditing] = useState<ProductItem | null>(null);

  return (
    <>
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
      <PagedTable<ProductItem>
        title={title}
        path={path}
        empty={empty}
        reloadKey={tick}
        columns={["Бараа", "Брэнд", "Дэлгүүр", "Ангилал", "Үнэ", ""]}
        renderRow={(item) => (
          <TableRow>
            <TableCell className="font-medium">
              <Link href={`/products/${item.id}`} className="hover:text-primary">
                {item.name}
              </Link>
              {item.verified ? <Badge className="ml-2">Authentic</Badge> : null}
            </TableCell>
            <TableCell>{item.brandName}</TableCell>
            <TableCell>{item.storeName}</TableCell>
            <TableCell>{item.category}</TableCell>
            <TableCell className="whitespace-nowrap">{item.price}</TableCell>
            <TableCell className="text-right">
              <RowActions
                onEdit={() => setEditing(item)}
                message={`«${item.name}» барааг устгах уу?`}
                onDelete={async () => {
                  await remove(`/admin/products/${item.id}`);
                  if (editing?.id === item.id) setEditing(null);
                  await refresh();
                }}
              />
            </TableCell>
          </TableRow>
        )}
      />
    </>
  );
}

function BrandList() {
  const { tick, refresh } = useListRefresh();
  const [editing, setEditing] = useState<BrandItem | null>(null);

  return (
    <>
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
      <PagedTable<BrandItem>
        title="Брэнд"
        path="/admin/brands"
        empty="Брэнд алга."
        reloadKey={tick}
        columns={["Нэр", "Дэлгүүр", ""]}
        renderRow={(item) => (
          <TableRow>
            <TableCell className="font-medium">
              <Link href={`/brands/${item.slug}`} className="hover:text-primary">
                {item.name}
              </Link>
            </TableCell>
            <TableCell>{item.storeNames || "—"}</TableCell>
            <TableCell className="text-right">
              <RowActions
                onEdit={() => setEditing(item)}
                message={`«${item.name}» брэндийг устгах уу? Энэ брэндийн бараа хамт устана.`}
                onDelete={async () => {
                  await remove(`/admin/brands/${item.id}`);
                  if (editing?.id === item.id) setEditing(null);
                  await refresh();
                }}
              />
            </TableCell>
          </TableRow>
        )}
      />
    </>
  );
}

function FeaturedList() {
  const { tick, refresh } = useListRefresh();
  const [editing, setEditing] = useState<FeaturedItem | null>(null);
  const [creating, setCreating] = useState(false);
  const canWrite = useCanWrite();

  function close() {
    setEditing(null);
    setCreating(false);
  }

  return (
    <>
      {creating || editing ? (
        <FeaturedEditor
          key={editing?.id ?? "new"}
          item={editing}
          onClose={close}
          onSaved={async () => {
            close();
            await refresh();
          }}
        />
      ) : null}
      <PagedTable<FeaturedItem>
        title="Онцлох"
        path="/admin/featured"
        empty="Онцлох зүйл алга."
        reloadKey={tick}
        action={
          canWrite ? (
            <Button type="button" size="sm" onClick={() => setCreating(true)}>
              Нэмэх
            </Button>
          ) : null
        }
        columns={["Төрөл", "Нэр", "Хугацаа", ""]}
        renderRow={(item) => (
          <TableRow>
            <TableCell>{featureKindLabel[item.kind]}</TableCell>
            <TableCell className="font-medium">
              <Link href={item.href} className="hover:text-primary">
                {item.name}
              </Link>
            </TableCell>
            <TableCell>{rangeLabel(item.featuredFrom, item.featuredUntil)}</TableCell>
            <TableCell className="text-right">
              <RowActions
                editLabel="Засах"
                deleteLabel="Хасах"
                onEdit={() => setEditing(item)}
                message={`«${item.name}»-ийг онцлохоос хасах уу?`}
                onDelete={async () => {
                  await remove(`/admin/featured/${item.id}`);
                  if (editing?.id === item.id) setEditing(null);
                  await refresh();
                }}
              />
            </TableCell>
          </TableRow>
        )}
      />
    </>
  );
}

function LogList() {
  const { tick, refresh } = useListRefresh();
  const [editing, setEditing] = useState<LogItem | null>(null);

  return (
    <>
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
      <PagedTable<LogItem>
        title="Log"
        path="/admin/logs"
        empty="Үйлдэл бүртгэгдээгүй байна."
        reloadKey={tick}
        columns={["Огноо", "Хэн", "Бичлэг", ""]}
        renderRow={(item) => (
          <TableRow>
            <TableCell className="whitespace-nowrap text-muted-foreground">{formatLogTime(item.createdAt)}</TableCell>
            <TableCell>
              <p>{item.actorName ?? "Систем"}</p>
              <p className="text-xs text-muted-foreground">
                {item.actorRole ? roleLabel(item.actorRole, text.admin.systemAdmin, text.admin.storeAdmin) : ""}
                {item.actorEmail ? ` · ${item.actorEmail}` : ""}
              </p>
            </TableCell>
            <TableCell className="max-w-md whitespace-normal">{item.detail}</TableCell>
            <TableCell className="text-right">
              <RowActions
                onEdit={() => setEditing(item)}
                message="Энэ логийг устгах уу?"
                onDelete={async () => {
                  await remove(`/admin/logs/${item.id}`);
                  if (editing?.id === item.id) setEditing(null);
                  await refresh();
                }}
              />
            </TableCell>
          </TableRow>
        )}
      />
    </>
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
      <div className="sm:col-span-2">
        <ImageField label="Дэлгүүрийн зураг" value={image} onChange={setImage} />
      </div>
      <Field label="Товч тайлбар" className="sm:col-span-2">
        <Textarea value={about} onChange={(event) => setAbout(event.target.value)} rows={3} />
      </Field>
    </Editor>
  );
}

function UserEditor({
  item,
  withAccess,
  onClose,
  onSaved,
}: {
  item: UserItem;
  withAccess: boolean;
  onClose: () => void;
  onSaved: () => Promise<void>;
}) {
  const [name, setName] = useState(item.name);
  const [email, setEmail] = useState(item.email);
  const [access, setAccess] = useState<AccessLevel>(item.access === "readonly" ? "readonly" : "full");
  return (
    <Editor
      title={`${item.name} засах`}
      onClose={onClose}
      onSubmit={() =>
        backend(`/admin/users/${item.id}`, {
          method: "PATCH",
          body: JSON.stringify(withAccess ? { name, email, access } : { name, email }),
        })
      }
      onSaved={onSaved}
    >
      <TextField label="Нэр" value={name} onChange={setName} />
      <TextField label="И-мэйл" value={email} onChange={setEmail} />
      {withAccess ? <AccessField value={access} onChange={setAccess} /> : null}
    </Editor>
  );
}

function AdminCreate({ onClose, onSaved }: { onClose: () => void; onSaved: () => Promise<void> }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [access, setAccess] = useState<AccessLevel>("readonly");
  return (
    <Editor
      title="Админ нэмэх"
      onClose={onClose}
      onSubmit={() => backend("/admin/users", { method: "POST", body: JSON.stringify({ name, email, password, access }) })}
      onSaved={onSaved}
    >
      <TextField label="Нэр" value={name} onChange={setName} />
      <TextField label="И-мэйл" value={email} onChange={setEmail} />
      <TextField label="Нууц үг" value={password} onChange={setPassword} type="password" />
      <AccessField value={access} onChange={setAccess} />
    </Editor>
  );
}

function AccessField({ value, onChange }: { value: AccessLevel; onChange: (value: AccessLevel) => void }) {
  return (
    <Field label="Зэрэглэл">
      <Select value={value} onValueChange={(next) => onChange(next === "readonly" ? "readonly" : "full")}>
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="full">{text.admin.full}</SelectItem>
          <SelectItem value="readonly">{text.admin.readonly}</SelectItem>
        </SelectContent>
      </Select>
    </Field>
  );
}

function ProductEditor({ item, onClose, onSaved }: { item: ProductItem; onClose: () => void; onSaved: () => Promise<void> }) {
  const { brands, categories } = useCatalog();
  const [name, setName] = useState(item.name);
  const [price, setPrice] = useState(item.price);
  const [category, setCategory] = useState(item.category);
  const [brandSlug, setBrandSlug] = useState(item.brandSlug);
  const [description, setDescription] = useState(item.description);
  const [verified, setVerified] = useState(item.verified);
  const [image, setImage] = useState(item.image ?? "");
  const options = brands.some((brand) => brand.slug === item.brandSlug)
    ? brands
    : [{ slug: item.brandSlug, name: item.brandName, featuredFrom: null, featuredUntil: null, image: null }, ...brands];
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
      <Field label="Ангилал">
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {categoryOptions.map((entry) => (
              <SelectItem key={entry} value={entry}>
                {entry}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <Field label="Брэнд">
        <Select value={brandSlug} onValueChange={setBrandSlug}>
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {options.map((brand) => (
              <SelectItem key={brand.slug} value={brand.slug}>
                {brand.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <Field label="Тайлбар" className="sm:col-span-2">
        <Textarea value={description} onChange={(event) => setDescription(event.target.value)} rows={3} />
      </Field>
      <div className="sm:col-span-2">
        <ImageField label="Барааны зураг" value={image} onChange={setImage} />
      </div>
      <label className="flex items-center gap-2 text-sm sm:col-span-2">
        <Checkbox checked={verified} onCheckedChange={(value) => setVerified(value === true)} />
        <span className="font-medium">Authentic баталгаатай</span>
      </label>
    </Editor>
  );
}

function BrandEditor({ item, onClose, onSaved }: { item: BrandItem; onClose: () => void; onSaved: () => Promise<void> }) {
  const [name, setName] = useState(item.name);
  const [featuredFrom, setFeaturedFrom] = useState(item.featuredFrom ?? "");
  const [featuredUntil, setFeaturedUntil] = useState(item.featuredUntil ?? "");
  const [image, setImage] = useState(item.image ?? "");
  return (
    <Editor
      title={`${item.name} засах`}
      onClose={onClose}
      onSubmit={() =>
        backend(`/admin/brands/${item.id}`, {
          method: "PATCH",
          body: JSON.stringify({ name, featuredFrom: featuredFrom || null, featuredUntil: featuredUntil || null, image: image || null }),
        })
      }
      onSaved={onSaved}
    >
      <TextField label="Брэндийн нэр" value={name} onChange={setName} />
      <TextField label="Эхлэх өдөр" type="date" value={featuredFrom} onChange={setFeaturedFrom} />
      <TextField label="Дуусах өдөр" type="date" value={featuredUntil} onChange={setFeaturedUntil} />
      <div className="sm:col-span-2">
        <ImageField label="Брэндийн зураг" value={image} onChange={setImage} />
      </div>
      <p className="text-sm text-muted-foreground sm:col-span-2">
        Хоёуланг нь хоосон орхивол онцлохоос хасагдана.
        {featuredFrom && featuredUntil ? ` ${rangeLabel(featuredFrom, featuredUntil)}` : ""}
      </p>
    </Editor>
  );
}

function FeaturedEditor({
  item,
  onClose,
  onSaved,
}: {
  item: FeaturedItem | null;
  onClose: () => void;
  onSaved: () => Promise<void>;
}) {
  const [kind, setKind] = useState<FeatureKind | "">(item?.kind ?? "");
  const [query, setQuery] = useState("");
  const [options, setOptions] = useState<{ id: string; name: string; detail: string; image: string | null }[]>([]);
  const [loadingOptions, setLoadingOptions] = useState(false);
  const [targetId, setTargetId] = useState(item?.targetId ?? "");
  const [targetName, setTargetName] = useState(item?.name ?? "");
  const [featuredFrom, setFeaturedFrom] = useState(item?.featuredFrom ?? "");
  const [featuredUntil, setFeaturedUntil] = useState(item?.featuredUntil ?? "");

  useEffect(() => {
    if (!kind) {
      setOptions([]);
      return;
    }
    let active = true;
    setOptions([]);
    setLoadingOptions(true);
    const handle = setTimeout(() => {
      const q = encodeURIComponent(query.trim());
      backend<{ items: { id: string; name: string; detail: string; image: string | null }[] }>(`/admin/featured/options?kind=${kind}&q=${q}`)
        .then((data) => {
          if (active) setOptions(data.items);
        })
        .catch(() => {
          if (active) setOptions([]);
        })
        .finally(() => {
          if (active) setLoadingOptions(false);
        });
    }, 200);
    return () => {
      active = false;
      clearTimeout(handle);
    };
  }, [kind, query]);

  function changeKind(next: FeatureKind) {
    setKind(next);
    setQuery("");
    setTargetId("");
    setTargetName("");
  }

  return (
    <Editor
      title={item ? `${item.name} онцлох` : "Онцлох нэмэх"}
      onClose={onClose}
      onSubmit={() =>
        backend(item ? `/admin/featured/${item.id}` : "/admin/featured", {
          method: item ? "PATCH" : "POST",
          body: JSON.stringify({ kind, targetId, featuredFrom, featuredUntil }),
        })
      }
      onSaved={onSaved}
    >
      <Field label="Төрөл">
        <Select value={kind || undefined} onValueChange={(next) => changeKind(next === "store" || next === "brand" ? next : "product")}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Төрөл сонгох" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="product">Бараа</SelectItem>
            <SelectItem value="brand">Брэнд</SelectItem>
            <SelectItem value="store">Дэлгүүр</SelectItem>
          </SelectContent>
        </Select>
      </Field>
      <div className="hidden sm:block" />
      {kind ? (
        <div className="sm:col-span-2">
          <TextField label="Хайх" value={query} onChange={setQuery} placeholder="Нэрээр хайх" />
          <ul className="mt-2 rounded-md border border-border" style={{ height: 240, overflowY: "auto" }}>
            {loadingOptions ? <li className="px-3 py-2 text-sm text-muted-foreground">Ачаалж байна</li> : null}
            {!loadingOptions && options.length === 0 ? <li className="px-3 py-2 text-sm text-muted-foreground">Олдсонгүй</li> : null}
            {options.map((option) => (
              <li key={option.id}>
                <button
                  type="button"
                  onClick={() => {
                    setTargetId(option.id);
                    setTargetName(option.name);
                  }}
                  className={cn(
                    "flex w-full items-center gap-3 px-3 py-2 text-left text-sm hover:bg-muted",
                    targetId === option.id && "bg-primary/10 text-primary",
                  )}
                >
                  {option.image ? (
                    <img src={mediaUrl(option.image)} alt="" className="rounded-md object-cover" style={{ width: 40, height: 40, flexShrink: 0 }} />
                  ) : (
                    <span className="grid place-items-center rounded-md bg-muted text-xs font-bold" style={{ width: 40, height: 40, flexShrink: 0 }}>
                      {option.name.slice(0, 1)}
                    </span>
                  )}
                  <span className="min-w-0 flex-1 truncate font-medium">{option.name}</span>
                  {option.detail ? <span className="max-w-28 shrink-0 truncate text-xs text-muted-foreground">{option.detail}</span> : null}
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-sm text-muted-foreground">{targetName ? `Сонгосон: ${targetName}` : "Жагсаалтаас нэгийг сонгоно."}</p>
        </div>
      ) : (
        <p className="text-sm text-muted-foreground sm:col-span-2">Эхлээд төрлөө сонгоно. Дараа нь тухайн төрлийн жагсаалт гарна.</p>
      )}
      <TextField label="Эхлэх өдөр" type="date" value={featuredFrom} onChange={setFeaturedFrom} />
      <TextField label="Дуусах өдөр" type="date" value={featuredUntil} onChange={setFeaturedUntil} />
      <p className="text-sm text-muted-foreground sm:col-span-2">
        {featuredFrom && featuredUntil ? rangeLabel(featuredFrom, featuredUntil) : "Эхлэх болон дуусах өдрийг сонгоно."}
      </p>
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
      <Field label="Бичлэг" className="sm:col-span-2">
        <Textarea value={detail} onChange={(event) => setDetail(event.target.value)} rows={3} />
      </Field>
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
  const [ask, setAsk] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAsk(true);
  }

  async function run() {
    setPending(true);
    setError("");
    try {
      await onSubmit();
      setAsk(false);
      await onSaved();
    } catch (reason) {
      setAsk(false);
      setError(reason instanceof ApiError ? reason.message : "Хадгалж чадсангүй");
      setPending(false);
    }
  }

  return (
    <Dialog open onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <form onSubmit={submit} className="grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">{children}</div>
          {error ? <p className="text-sm text-destructive">{error}</p> : null}
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Болих
            </Button>
            <Button type="submit" disabled={pending}>
              {pending ? "Хадгалж байна" : "Хадгалах"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
      <ConfirmDialog
        open={ask}
        onOpenChange={setAsk}
        message="Хадгалах уу?"
        confirmLabel="Хадгалах"
        pendingLabel="Хадгалж байна"
        pending={pending}
        onConfirm={() => void run()}
      />
    </Dialog>
  );
}

function Field({ label, className, children }: { label: string; className?: string; children: ReactNode }) {
  return (
    <div className={cn("grid gap-2", className)}>
      <Label>{label}</Label>
      {children}
    </div>
  );
}

function TextField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <Field label={label}>
      <Input type={type} value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} />
    </Field>
  );
}

function RowActions({
  onEdit,
  onDelete,
  message,
  editLabel = "Засах",
  deleteLabel = "Устгах",
}: {
  onEdit: () => void;
  onDelete?: () => Promise<void>;
  message?: string;
  editLabel?: string;
  deleteLabel?: string;
}) {
  const canWrite = useCanWrite();
  if (!canWrite) return null;
  return (
    <div className="flex justify-end gap-2">
      <Button type="button" variant="outline" size="sm" onClick={onEdit}>
        {editLabel}
      </Button>
      {onDelete && message ? <DeleteButton label={deleteLabel} message={message} onDelete={onDelete} /> : null}
    </div>
  );
}

function DeleteButton({ label, message, onDelete }: { label: string; message: string; onDelete: () => Promise<void> }) {
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function confirm(event: { preventDefault: () => void }) {
    event.preventDefault();
    setPending(true);
    setError("");
    try {
      await onDelete();
      setOpen(false);
    } catch (reason) {
      setError(reason instanceof ApiError ? reason.message : "Устгаж чадсангүй");
      setPending(false);
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <Button type="button" variant="destructive" size="sm">
          {label}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Баталгаажуулах</AlertDialogTitle>
          <AlertDialogDescription>{message}</AlertDialogDescription>
        </AlertDialogHeader>
        {error ? <p className="text-sm text-destructive">{error}</p> : null}
        <AlertDialogFooter>
          <AlertDialogCancel disabled={pending}>Болих</AlertDialogCancel>
          <AlertDialogAction variant="destructive" disabled={pending} onClick={(event) => void confirm(event)}>
            {pending ? "Устгаж байна" : label}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

async function remove(path: string) {
  await backend(path, { method: "DELETE" });
}

type CategoryItem = {
  id: string;
  name: string;
  parentId: string | null;
  depth: number;
};

type CategoryDraft = { mode: "create"; parentId: string | null } | { mode: "edit"; item: CategoryItem };

function CategoryList() {
  const canWrite = useCanWrite();
  const { tick, refresh } = useListRefresh();
  const [items, setItems] = useState<CategoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [draft, setDraft] = useState<CategoryDraft | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    backend<{ items: CategoryItem[] }>("/admin/categories")
      .then((data) => {
        if (!active) return;
        setItems(data.items);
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
  }, [tick]);

  const hidden = draft?.mode === "edit" ? new Set([draft.item.id, ...childIds(items, draft.item.id)]) : new Set<string>();
  const parents = items.filter((item) => !hidden.has(item.id));

  return (
    <>
      {draft ? (
        <CategoryEditor
          key={draft.mode === "edit" ? draft.item.id : `new-${draft.parentId ?? "root"}`}
          title={draft.mode === "edit" ? `«${draft.item.name}» засах` : draft.parentId ? "Дэд ангилал нэмэх" : "Ангилал нэмэх"}
          initialName={draft.mode === "edit" ? draft.item.name : ""}
          initialParentId={draft.mode === "edit" ? draft.item.parentId : draft.parentId}
          parents={parents}
          onClose={() => setDraft(null)}
          onSubmit={(name, parentId) =>
            draft.mode === "edit"
              ? backend(`/admin/categories/${draft.item.id}`, {
                  method: "PATCH",
                  body: JSON.stringify({ name, parentId }),
                })
              : backend("/admin/categories", { method: "POST", body: JSON.stringify({ name, parentId }) })
          }
          onSaved={async () => {
            setDraft(null);
            await refresh();
          }}
        />
      ) : null}
      <div className="overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10">
        <div className="flex flex-wrap items-end justify-between gap-2 border-b px-5 py-4">
          <div>
            <h2 className="text-base font-medium">Ангилал</h2>
            <p className="mt-1 text-sm text-muted-foreground">Үндсэн ангилал болон түүний доорх дэд ангилал.</p>
          </div>
          {canWrite ? (
            <Button type="button" size="sm" onClick={() => setDraft({ mode: "create", parentId: null })}>
              Ангилал нэмэх
            </Button>
          ) : null}
        </div>
        {error ? <p className="px-5 pt-3 text-sm text-destructive">{error}</p> : null}
        {loading ? <p className="px-5 py-8 text-sm text-muted-foreground">Ачаалж байна</p> : null}
        {!loading && items.length === 0 ? <p className="px-5 py-8 text-sm text-muted-foreground">Ангилал алга.</p> : null}
        {!loading && items.length > 0 ? (
          <ul className="px-3 py-3">
            {items.map((item) => (
              <li key={item.id} className="flex items-center gap-2 rounded-lg py-1.5 pr-2" style={{ paddingLeft: 8 + item.depth * 24 }}>
                <span className="min-w-0 flex-1 truncate">
                  {item.depth > 0 ? <span className="mr-2 text-muted-foreground">└</span> : null}
                  <span className="font-medium">{item.name}</span>
                </span>
                {canWrite ? (
                  <div className="flex shrink-0 items-center gap-2">
                    <Button type="button" variant="ghost" size="sm" onClick={() => setDraft({ mode: "create", parentId: item.id })}>
                      Дэд нэмэх
                    </Button>
                    <RowActions
                      onEdit={() => setDraft({ mode: "edit", item })}
                      message={`«${item.name}» ангиллыг устгах уу?`}
                      onDelete={async () => {
                        await remove(`/admin/categories/${item.id}`);
                        await refresh();
                      }}
                    />
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </>
  );
}

function CategoryEditor({
  title,
  initialName,
  initialParentId,
  parents,
  onClose,
  onSubmit,
  onSaved,
}: {
  title: string;
  initialName: string;
  initialParentId: string | null;
  parents: CategoryItem[];
  onClose: () => void;
  onSubmit: (name: string, parentId: string | null) => Promise<unknown>;
  onSaved: () => Promise<void>;
}) {
  const [name, setName] = useState(initialName);
  const [parentId, setParentId] = useState(initialParentId ?? "root");
  return (
    <Editor title={title} onClose={onClose} onSubmit={() => onSubmit(name, parentId === "root" ? null : parentId)} onSaved={onSaved}>
      <TextField label="Нэр" value={name} onChange={setName} />
      <Field label="Эцэг ангилал">
        <Select value={parentId} onValueChange={setParentId}>
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="root">Үндсэн ангилал</SelectItem>
            {parents.map((item) => (
              <SelectItem key={item.id} value={item.id}>
                {`${"— ".repeat(item.depth)}${item.name}`}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
    </Editor>
  );
}

function PagedTable<T extends { id: string }>({
  title,
  path,
  empty,
  note,
  error,
  reloadKey = 0,
  columns,
  renderRow,
  action,
}: {
  title: string;
  path: string;
  empty: string;
  note?: string;
  error?: string;
  reloadKey?: number;
  columns: string[];
  renderRow: (item: T) => ReactNode;
  action?: ReactNode;
}) {
  const [page, setPage] = useState(1);
  const [data, setData] = useState<Page<T> | null>(null);
  const [loadError, setLoadError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    backend<Page<T>>(`${path}${path.includes("?") ? "&" : "?"}page=${page}`)
      .then((next) => {
        if (!active) return;
        setData(next);
        setLoadError("");
      })
      .catch((reason: unknown) => {
        if (!active) return;
        setLoadError(reason instanceof Error ? reason.message : "Уншиж чадсангүй");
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
    <div className="overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10">
      <div className="flex flex-wrap items-end justify-between gap-2 border-b px-5 py-4">
        <div>
          <h2 className="text-base font-medium">{title}</h2>
          {note ? <p className="mt-1 text-sm text-muted-foreground">{note}</p> : null}
        </div>
        <div className="flex items-center gap-3">
          {action}
          <p className="text-xs text-muted-foreground">{loading ? "Ачаалж байна" : `${from}–${to} / ${total}`}</p>
        </div>
      </div>
      {error || loadError ? <p className="px-5 pt-3 text-sm text-destructive">{error || loadError}</p> : null}
      <Table className="[&_td]:px-5 [&_td]:py-3 [&_th]:px-5">
        <TableHeader>
          <TableRow>
            {columns.map((column) => (
              <TableHead key={column || "actions"} className={column ? undefined : "w-40 text-right"}>
                {column}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {loading ? (
            <TableRow>
              <TableCell colSpan={columns.length} className="py-8 text-muted-foreground">
                Ачаалж байна
              </TableCell>
            </TableRow>
          ) : null}
          {!loading && data && data.items.length === 0 ? (
            <TableRow>
              <TableCell colSpan={columns.length} className="py-8 text-muted-foreground">
                {empty}
              </TableCell>
            </TableRow>
          ) : null}
          {(data?.items ?? []).map((item) => (
            <Fragment key={item.id}>{renderRow(item)}</Fragment>
          ))}
        </TableBody>
      </Table>
      <div className="flex items-center justify-between gap-3 border-t px-5 py-3">
        <Button type="button" variant="outline" size="sm" disabled={page <= 1 || loading} onClick={() => setPage((current) => Math.max(1, current - 1))}>
          Өмнөх
        </Button>
        <p className="text-sm text-muted-foreground">
          {page} / {pageCount}
        </p>
        <Button type="button" variant="outline" size="sm" disabled={page >= pageCount || loading} onClick={() => setPage((current) => current + 1)}>
          Дараах
        </Button>
      </div>
    </div>
  );
}
