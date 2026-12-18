"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ProductForm } from "@/components/sell/product-form";
import type { Store } from "@/lib/home-data";
import type { SessionUser } from "@/components/admin/admin-app";
import { text } from "@/lib/text";

type Session = { user: SessionUser; store: Store | null };

export function SellForm() {
  const [session, setSession] = useState<Session | null | "loading">("loading");

  useEffect(() => {
    let active = true;
    fetch("/api/auth/me", { cache: "no-store" })
      .then(async (response) => {
        if (!active) return;
        if (!response.ok) {
          setSession(null);
          return;
        }
        setSession((await response.json()) as Session);
      })
      .catch(() => {
        if (active) setSession(null);
      });
    return () => {
      active = false;
    };
  }, []);

  if (session === "loading") return <p className="text-sm text-muted-foreground">{text.loading}</p>;
  if (!session || session.user.role !== "store_admin" || !session.store) {
    return (
      <div className="rounded-2xl border border-border bg-card p-6 text-sm leading-6 text-foreground/80">
        <p>{text.sell.gate}</p>
        <div className="mt-4 flex gap-4 font-semibold">
          <Link href="/admin/login" className="text-[#ff6a00]">
            {text.sell.login}
          </Link>
          <Link href="/register" className="text-foreground">
            {text.sell.openStore}
          </Link>
        </div>
      </div>
    );
  }

  return <ProductForm storeName={session.store.name} />;
}
