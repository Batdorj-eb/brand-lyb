"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LogoMark } from "@/components/logo-mark";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import type { Store } from "@/lib/home-data";
import { StorePanel } from "@/components/admin/store-panel";
import { SystemPanel } from "@/components/admin/system-panel";

export type SessionUser = {
  id: string;
  email: string;
  name: string;
  role: "system_admin" | "store_admin";
  access?: "full" | "readonly";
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

  if (!session) {
    return (
      <div className="min-h-dvh bg-muted/40 text-foreground">
        <p className="px-4 py-8 text-sm text-muted-foreground">Ачаалж байна</p>
      </div>
    );
  }

  if (session.user.role === "system_admin") {
    return (
      <div className="min-h-dvh bg-muted/40 text-foreground">
        <header className="flex h-14 items-center justify-between gap-3 border-b bg-card px-4">
          <div className="flex min-w-0 items-center gap-3">
            <LogoMark className="h-7 w-auto" />
            <Separator orientation="vertical" className="h-6" />
            <div className="min-w-0">
              <p className="text-sm font-medium">Системийн админ</p>
              <p className="truncate text-xs text-muted-foreground">
                {session.user.name} · {session.user.access === "readonly" ? "Зөвхөн унших" : "Бүтэн эрх"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button type="button" variant="outline" onClick={() => void logout()}>
              Гарах
            </Button>
          </div>
        </header>
        <main className="mx-auto max-w-[1280px] px-4 py-6">
          <SystemPanel selfId={session.user.id} access={session.user.access === "readonly" ? "readonly" : "full"} />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-muted/40 text-foreground">
      <header className="flex h-14 items-center justify-between gap-3 border-b bg-card px-4">
        <div className="flex min-w-0 items-center gap-3">
          <LogoMark className="h-7 w-auto" />
          <Separator orientation="vertical" className="h-6" />
          <div className="min-w-0">
            <p className="text-sm font-medium">Дэлгүүрийн админ</p>
            <p className="truncate text-xs text-muted-foreground">
              {session.store?.name ?? "Дэлгүүр"} · {session.user.name}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button type="button" variant="outline" onClick={() => void logout()}>
            Гарах
          </Button>
        </div>
      </header>
      <main className="mx-auto max-w-[1280px] px-4 py-6">
        {session.store ? (
          <StorePanel store={session.store} />
        ) : (
          <p className="text-sm text-muted-foreground">Энэ хэрэглэгчид дэлгүүр холбогдоогүй байна.</p>
        )}
      </main>
    </div>
  );
}
