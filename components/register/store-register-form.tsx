"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { categories } from "@/lib/home-data";

type Fields = {
  storeName: string;
  ownerName: string;
  phone: string;
  email: string;
  category: string;
  about: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const emptyFields: Fields = {
  storeName: "",
  ownerName: "",
  phone: "",
  email: "",
  category: "",
  about: "",
};

export function StoreRegisterForm() {
  const [fields, setFields] = useState<Fields>(emptyFields);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState<Fields | null>(null);

  function update(key: keyof Fields, value: string) {
    setFields((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(fields);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitted(fields);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-[#eee] bg-white p-6 sm:p-8">
        <p className="text-xs font-semibold tracking-[0.14em] text-[#ff6a00]">ХҮЛЭЭН АВЛАА</p>
        <h2 className="mt-2 text-2xl font-bold">{submitted.storeName}</h2>
        <p className="mt-3 text-sm leading-6 text-[#555]">
          Дэлгүүрийн бүртгэлийн мэдээллийг хүлээж авлаа. Хадгалах сервер одоогоор холбогдоогүй тул энэ хүсэлт хадгалагдахгүй.
        </p>
        <dl className="mt-6 space-y-2 text-sm">
          <Summary label="Эзэмшигч" value={submitted.ownerName} />
          <Summary label="Утас" value={submitted.phone} />
          <Summary label="И-мэйл" value={submitted.email} />
          <Summary label="Ангилал" value={submitted.category} />
        </dl>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/home" className="rounded-full bg-[#ff6a00] px-5 py-2.5 text-center text-sm font-semibold text-white">
            Дэлгүүрээр зочлох
          </Link>
          <button
            type="button"
            onClick={() => {
              setSubmitted(null);
              setFields(emptyFields);
            }}
            className="rounded-full border border-[#e5e5e5] px-5 py-2.5 text-sm font-semibold"
          >
            Өөр хүсэлт бөглөх
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-[#eee] bg-white p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Дэлгүүрийн нэр"
          name="storeName"
          value={fields.storeName}
          error={errors.storeName}
          onChange={(value) => update("storeName", value)}
        />
        <Field
          label="Эзэмшигчийн нэр"
          name="ownerName"
          value={fields.ownerName}
          error={errors.ownerName}
          onChange={(value) => update("ownerName", value)}
        />
        <Field
          label="Утас"
          name="phone"
          type="tel"
          value={fields.phone}
          error={errors.phone}
          onChange={(value) => update("phone", value)}
        />
        <Field
          label="И-мэйл"
          name="email"
          type="email"
          value={fields.email}
          error={errors.email}
          onChange={(value) => update("email", value)}
        />
        <label className="block text-sm sm:col-span-2">
          <span className="font-medium">Ангилал</span>
          <select
            name="category"
            value={fields.category}
            onChange={(event) => update("category", event.target.value)}
            aria-invalid={Boolean(errors.category)}
            className="mt-1.5 h-11 w-full rounded-lg border border-[#e4e4e4] bg-white px-3 outline-none focus:border-[#ff6a00]"
          >
            <option value="">Ангилал сонгох</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {errors.category ? <span className="mt-1 block text-xs text-[#dc2626]">{errors.category}</span> : null}
        </label>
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
      <button
        type="submit"
        className="mt-6 h-11 rounded-full bg-[#ff6a00] px-6 text-sm font-semibold text-white hover:bg-[#e45f00]"
      >
        Бүртгүүлэх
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

function Summary({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-3">
      <dt className="w-24 shrink-0 text-[#888]">{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

function validate(fields: Fields): Errors {
  const errors: Errors = {};
  if (!fields.storeName.trim()) errors.storeName = "Дэлгүүрийн нэрийг оруулна уу.";
  if (!fields.ownerName.trim()) errors.ownerName = "Эзэмшигчийн нэрийг оруулна уу.";
  if (!/^\d{8,}$/.test(fields.phone.replace(/\s|-/g, ""))) errors.phone = "Утасны дугаар хамгийн багадаа 8 оронтой байна.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) errors.email = "И-мэйл хаягаа зөв оруулна уу.";
  if (!fields.category) errors.category = "Ангилал сонгоно уу.";
  return errors;
}
