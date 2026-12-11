"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useCatalog } from "@/lib/catalog";

type Fields = {
  storeName: string;
  ownerName: string;
  phone: string;
  email: string;
  password: string;
  about: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const emptyFields: Fields = {
  storeName: "",
  ownerName: "",
  phone: "",
  email: "",
  password: "",
  about: "",
};

export function StoreRegisterForm() {
  const router = useRouter();
  const { reload } = useCatalog();
  const [fields, setFields] = useState<Fields>(emptyFields);
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [pending, setPending] = useState(false);

  function update(key: keyof Fields, value: string) {
    setFields((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(fields);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setPending(true);
    setFormError("");
    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(fields),
    });
    const data = (await response.json()) as { error?: string };
    if (!response.ok) {
      setPending(false);
      setFormError(data.error ?? "Бүртгэж чадсангүй");
      return;
    }
    await reload();
    router.push("/admin");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-[#eee] bg-white p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Дэлгүүрийн нэр" name="storeName" value={fields.storeName} error={errors.storeName} onChange={(value) => update("storeName", value)} />
        <Field label="Эзэмшигчийн нэр" name="ownerName" value={fields.ownerName} error={errors.ownerName} onChange={(value) => update("ownerName", value)} />
        <Field label="Утас" name="phone" type="tel" value={fields.phone} error={errors.phone} onChange={(value) => update("phone", value)} />
        <Field label="И-мэйл" name="email" type="email" value={fields.email} error={errors.email} onChange={(value) => update("email", value)} />
        <Field label="Нууц үг" name="password" type="password" value={fields.password} error={errors.password} onChange={(value) => update("password", value)} />
        <label className="block text-sm sm:col-span-2">
          <span className="font-medium">Товч тайлбар</span>
          <textarea
            name="about"
            value={fields.about}
            onChange={(event) => update("about", event.target.value)}
            rows={4}
            className="mt-1.5 w-full rounded-lg border border-[#e4e4e4] px-3 py-2 outline-none focus:border-[#ff6a00]"
            placeholder="Дэлгүүр юу зардагийг товч бичнэ үү"
          />
        </label>
      </div>
      {formError ? <p className="mt-4 text-sm text-[#dc2626]">{formError}</p> : null}
      <p className="mt-4 text-xs leading-5 text-[#888]">Бүртгэл дэлгүүрийн админ эрх үүсгэнэ. Дараа нь /admin хуудсаар бараагаа нэмнэ.</p>
      <button type="submit" disabled={pending} className="mt-4 h-11 rounded-full bg-[#ff6a00] px-6 text-sm font-semibold text-white hover:bg-[#e45f00] disabled:opacity-60">
        {pending ? "Бүртгэж байна" : "Бүртгээд админ руу орох"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  value,
  error,
  onChange,
  type = "text",
}: {
  label: string;
  name: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  type?: string;
}) {
  return (
    <label className="block text-sm">
      <span className="font-medium">{label}</span>
      <input
        name={name}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        className="mt-1.5 h-11 w-full rounded-lg border border-[#e4e4e4] px-3 outline-none focus:border-[#ff6a00]"
      />
      {error ? <span className="mt-1 block text-xs text-[#dc2626]">{error}</span> : null}
    </label>
  );
}

function validate(fields: Fields): Errors {
  const errors: Errors = {};
  if (!fields.storeName.trim()) errors.storeName = "Дэлгүүрийн нэрийг оруулна уу.";
  if (!fields.ownerName.trim()) errors.ownerName = "Эзэмшигчийн нэрийг оруулна уу.";
  if (!/^\d{8,}$/.test(fields.phone.replace(/\s|-/g, ""))) errors.phone = "Утасны дугаар хамгийн багадаа 8 оронтой байна.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) errors.email = "И-мэйл хаягаа зөв оруулна уу.";
  if (fields.password.length < 6) errors.password = "Нууц үг хамгийн багадаа 6 тэмдэгт.";
  return errors;
}
