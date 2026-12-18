"use client";

import { useState } from "react";
import { ApiError, backend } from "@/lib/backend";
import { mediaUrl } from "@/lib/media";

export function ImageField({
  label,
  value,
  onChange,
  disabled = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}) {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onFile(file: File | undefined) {
    if (!file) return;
    if (file.type !== "image/jpeg" && file.type !== "image/png" && file.type !== "image/webp") {
      setError("jpg, png, webp зураг оруулна уу");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("Зураг 5MB-аас бага байна");
      return;
    }
    const body = new FormData();
    body.append("file", file);
    setPending(true);
    setError("");
    try {
      const data = await backend<{ url: string }>("/uploads", { method: "POST", body });
      onChange(data.url);
    } catch (reason) {
      setError(reason instanceof ApiError ? reason.message : "Зураг оруулж чадсангүй");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="text-sm sm:col-span-2">
      <span className="font-medium">{label}</span>
      <div className="mt-1.5 flex flex-wrap items-center gap-3">
        {value ? <img src={mediaUrl(value)} alt="" className="h-20 w-20 rounded-md object-cover" /> : null}
        <label className={`inline-flex h-10 items-center rounded-full border border-border bg-card px-4 text-sm font-semibold hover:border-primary ${disabled ? "pointer-events-none opacity-50" : "cursor-pointer"}`}>
          {pending ? "Оруулж байна" : value ? "Зураг солих" : "Зураг оруулах"}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            disabled={pending || disabled}
            className="sr-only"
            onChange={(event) => {
              void onFile(event.target.files?.[0]);
              event.target.value = "";
            }}
          />
        </label>
        {value && !disabled ? (
          <button type="button" onClick={() => onChange("")} className="text-sm font-semibold text-muted-foreground hover:text-foreground">
            Хасах
          </button>
        ) : null}
      </div>
      {error ? <p className="mt-2 text-sm text-[#dc2626]">{error}</p> : null}
    </div>
  );
}
