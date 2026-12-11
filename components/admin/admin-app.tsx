"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import type { Store } from "@/lib/home-data";
import { StorePanel } from "@/components/admin/store-panel";
import { SystemPanel } from "@/components/admin/system-panel";

export type SessionUser = {
  id: string;
  email: string;
  name: string;
  role: "system_admin" | "store_admin";
};

type Session = { user: SessionUser; store: Store | null };

export function AdminApp() {
  const router = useRouter();
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/auth/me", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) {
          router.replace("/admin/login");
          return;
        }
        const data = (await response.json()) as Session;
        if (active) setSession(data);
      })
      .catch(() => router.replace("/admin/login"));
    return () => {
      active = false;
    };
  }, [router]);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <div className="min-h-dvh bg-[#f7f7f7] text-[#222]">
      <SiteHeader />
      <main className="mx-auto max-w-[1200px] px-4 py-8">
        {session ? (
          <>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-[#ff6a00]">
                  {session.user.role === "system_admin" ? "СИСТЕМИЙН АДМИН" : "ДЭЛГҮҮРИЙН АДМИН"}
                </p>
                <h1 className="mt-2 text-3xl font-black">
                  {session.user.role === "system_admin" ? "Brand Lyb удирдлага" : (session.store?.name ?? "Дэлгүүр")}
                </h1>
                <p className="mt-2 text-sm text-[#666]">
                  {session.user.name} · {session.user.email}
                </p>
              </div>
              <button
                type="button"
                onClick={() => void logout()}
                className="h-10 rounded-full border border-[#ddd] bg-white px-4 text-sm font-semibold hover:border-[#222]"
              >
                Гарах
              </button>
            </div>
            <div className="mt-8">
              {session.user.role === "system_admin" ? (
                <SystemPanel selfId={session.user.id} />
              ) : session.store ? (
                <StorePanel store={session.store} />
              ) : (
                <p className="text-sm text-[#666]">Энэ хэрэглэгчид дэлгүүр холбогдоогүй байна.</p>
              )}
            </div>
          </>
        ) : (
          <p className="text-sm text-[#666]">Ачаалж байна</p>
        )}
      </main>
    </div>
  );
}
