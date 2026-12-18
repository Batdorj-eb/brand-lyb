"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LogoMark } from "@/components/layout/logo-mark";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import type { Store } from "@/lib/home-data";
import { text } from "@/lib/text";
import { ConfirmDialog } from "@/components/admin/confirm-dialog";
import { StorePanel } from "@/components/admin/store-panel";
import { SystemPanel } from "@/components/admin/system-panel";

function LogoutButton({ onLogout }: { onLogout: () => Promise<void> }) {
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);

  return (
    <>
      <Button type="button" variant="outline" onClick={() => setOpen(true)}>
        {text.admin.logout}
      </Button>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        message="Гарах уу?"
        confirmLabel={text.admin.logout}
        pending={pending}
        onConfirm={() => {
          setPending(true);
          void onLogout();
        }}
      />
    </>
  );
}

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
        <p className="px-4 py-8 text-sm text-muted-foreground">{text.loading}</p>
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
              <p className="text-sm font-medium">{text.admin.systemTitle}</p>
              <p className="truncate text-xs text-muted-foreground">
                {session.user.name} · {session.user.access === "readonly" ? text.admin.readonly : text.admin.full}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <LogoutButton onLogout={logout} />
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
            <p className="text-sm font-medium">{text.admin.storeTitle}</p>
            <p className="truncate text-xs text-muted-foreground">
              {session.store?.name ?? text.store} · {session.user.name}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <LogoutButton onLogout={logout} />
        </div>
      </header>
      <main className="mx-auto max-w-[1280px] px-4 py-6">
        {session.store ? (
          <StorePanel store={session.store} />
        ) : (
          <p className="text-sm text-muted-foreground">{text.admin.noStore}</p>
        )}
      </main>
    </div>
  );
}
