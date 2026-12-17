"use client";

import { useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = (await response.json()) as { error?: string };
    setPending(false);
    if (!response.ok) {
      setError(data.error ?? "Нэвтрэж чадсангүй");
      return;
    }
    router.push(safeNext(params.get("next")));
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-border bg-card p-6 sm:p-8">
      <label className="block text-sm">
        <span className="font-medium">И-мэйл</span>
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete="username"
          className="mt-1.5 h-11 w-full rounded-lg border border-input bg-background px-3 text-foreground outline-none focus:border-primary"
        />
      </label>
      <label className="mt-4 block text-sm">
        <span className="font-medium">Нууц үг</span>
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="current-password"
          className="mt-1.5 h-11 w-full rounded-lg border border-input bg-background px-3 text-foreground outline-none focus:border-primary"
        />
      </label>
      {error ? <p className="mt-4 text-sm text-[#dc2626]">{error}</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="mt-5 h-11 rounded-full bg-[#ff6a00] px-6 text-sm font-semibold text-white hover:bg-[#e45f00] disabled:opacity-60"
      >
        {pending ? "Нэвтэрч байна" : "Нэвтрэх"}
      </button>
      <div className="mt-6 space-y-1 text-xs leading-5 text-muted-foreground">
        <p>Системийн админ: admin@brandlyb.mn / admin123</p>
        <p>Дэлгүүрийн админ жишээ: nomad@lyb.shop / store123</p>
      </div>
    </form>
  );
}

function safeNext(value: string | null) {
  if (!value || !value.startsWith("/admin") || value.startsWith("//") || value.startsWith("/admin/login")) return "/admin";
  return value;
}
