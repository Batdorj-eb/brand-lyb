"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useCatalog } from "@/lib/catalog";
import { emptyRegisterFields, validateRegister, type RegisterErrors, type RegisterFields } from "@/lib/forms";
import { text } from "@/lib/text";

export function StoreRegisterForm() {
  const router = useRouter();
  const { reload } = useCatalog();
  const [fields, setFields] = useState<RegisterFields>(emptyRegisterFields);
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [formError, setFormError] = useState("");
  const [pending, setPending] = useState(false);

  function update(key: keyof RegisterFields, value: string) {
    setFields((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateRegister(fields, text.register.errors);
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
      setFormError(data.error ?? text.register.failed);
      return;
    }
    await reload();
    router.push("/admin");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-border bg-card p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={text.register.storeName} name="storeName" value={fields.storeName} error={errors.storeName} onChange={(value) => update("storeName", value)} />
        <Field label={text.register.ownerName} name="ownerName" value={fields.ownerName} error={errors.ownerName} onChange={(value) => update("ownerName", value)} />
        <Field label={text.phone} name="phone" type="tel" value={fields.phone} error={errors.phone} onChange={(value) => update("phone", value)} />
        <Field label={text.email} name="email" type="email" value={fields.email} error={errors.email} onChange={(value) => update("email", value)} />
        <Field label={text.password} name="password" type="password" value={fields.password} error={errors.password} onChange={(value) => update("password", value)} />
        <Field label={text.bank} name="bankName" value={fields.bankName} error={errors.bankName} onChange={(value) => update("bankName", value)} placeholder={text.register.bankPlaceholder} />
        <Field label={text.account} name="accountNumber" value={fields.accountNumber} error={errors.accountNumber} onChange={(value) => update("accountNumber", value)} placeholder={text.register.accountPlaceholder} />
        <label className="block text-sm sm:col-span-2">
          <span className="font-medium">{text.about}</span>
          <textarea
            name="about"
            value={fields.about}
            onChange={(event) => update("about", event.target.value)}
            rows={4}
            className="mt-1.5 w-full rounded-lg border border-input bg-background px-3 py-2 text-foreground outline-none focus:border-primary"
            placeholder={text.register.aboutPlaceholder}
          />
        </label>
      </div>
      {formError ? <p className="mt-4 text-sm text-[#dc2626]">{formError}</p> : null}
      <p className="mt-4 text-xs leading-5 text-muted-foreground">{text.register.note}</p>
      <button type="submit" disabled={pending} className="mt-4 h-11 rounded-full bg-[#ff6a00] px-6 text-sm font-semibold text-white hover:bg-[#e45f00] disabled:opacity-60">
        {pending ? text.register.pending : text.register.submit}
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
  placeholder,
}: {
  label: string;
  name: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
}) {
  return (
    <label className="block text-sm">
      <span className="font-medium">{label}</span>
      <input
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        className="mt-1.5 h-11 w-full rounded-lg border border-input bg-background px-3 text-foreground outline-none focus:border-primary"
      />
      {error ? <span className="mt-1 block text-xs text-[#dc2626]">{error}</span> : null}
    </label>
  );
}
