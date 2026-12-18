"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ConfirmDialog } from "@/components/admin/confirm-dialog";
import { ImageField } from "@/components/media/image-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ApiError, backend } from "@/lib/backend";
import type { HomePromo } from "@/lib/home-promo";
import { text } from "@/lib/text";

const empty: HomePromo = {
  heroDates: "",
  heroTitle: "",
  heroOffer: "",
  heroNote: "",
  heroImage: null,
  tourKicker: "",
  tourTitle: "",
  tourNote: "",
  tourAction: "",
  tourHref: "",
  featuredKicker: "",
  featuredTitle: "",
  featuredNote: "",
  featuredAction: "",
  featuredHref: "",
};

export function HomeManager({ canWrite }: { canWrite: boolean }) {
  const [promo, setPromo] = useState<HomePromo>(empty);
  const [ready, setReady] = useState(false);
  const [pending, setPending] = useState(false);
  const [ask, setAsk] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    backend<HomePromo>("/admin/home")
      .then((data) => {
        setPromo(data);
        setReady(true);
      })
      .catch((reason) => {
        setError(reason instanceof ApiError ? reason.message : text.admin.homeFailed);
      });
  }, []);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canWrite) return;
    setAsk(true);
  }

  async function save() {
    setPending(true);
    setError("");
    setNotice("");
    try {
      const saved = await backend<HomePromo>("/admin/home", {
        method: "PATCH",
        body: JSON.stringify({ ...promo, heroImage: promo.heroImage || null }),
      });
      setPromo(saved);
      setNotice(text.admin.homeSaved);
      setAsk(false);
    } catch (reason) {
      setAsk(false);
      setError(reason instanceof ApiError ? reason.message : text.admin.homeFailed);
    } finally {
      setPending(false);
    }
  }

  if (!ready) return <p className="text-sm text-muted-foreground">{error || text.loading}</p>;

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <section className="overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10">
        <div className="border-b px-5 py-4">
          <h2 className="text-base font-medium">{text.admin.homeHero}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{text.admin.homeImageHint}</p>
        </div>
        <div className="grid gap-4 px-5 py-5 sm:grid-cols-2">
          <Field label={text.admin.homeDates} value={promo.heroDates} disabled={!canWrite} onChange={(heroDates) => setPromo({ ...promo, heroDates })} />
          <Field label={text.admin.homeOffer} value={promo.heroOffer} disabled={!canWrite} onChange={(heroOffer) => setPromo({ ...promo, heroOffer })} />
          <div className="sm:col-span-2">
            <Field label={text.name} value={promo.heroTitle} disabled={!canWrite} onChange={(heroTitle) => setPromo({ ...promo, heroTitle })} />
          </div>
          <Note label={text.about} value={promo.heroNote} disabled={!canWrite} onChange={(heroNote) => setPromo({ ...promo, heroNote })} />
          <div className="sm:col-span-2">
            <ImageField
              label={text.admin.homeHero}
              value={promo.heroImage ?? ""}
              disabled={!canWrite}
              onChange={(heroImage) => setPromo({ ...promo, heroImage: heroImage || null })}
            />
          </div>
        </div>
      </section>

      <CardFields
        title={text.admin.homeTour}
        kicker={promo.tourKicker}
        heading={promo.tourTitle}
        note={promo.tourNote}
        action={promo.tourAction}
        href={promo.tourHref}
        disabled={!canWrite}
        onChange={(patch) =>
          setPromo({
            ...promo,
            tourKicker: patch.kicker,
            tourTitle: patch.heading,
            tourNote: patch.note,
            tourAction: patch.action,
            tourHref: patch.href,
          })
        }
      />
      <CardFields
        title={text.admin.homeFeatured}
        kicker={promo.featuredKicker}
        heading={promo.featuredTitle}
        note={promo.featuredNote}
        action={promo.featuredAction}
        href={promo.featuredHref}
        disabled={!canWrite}
        onChange={(patch) =>
          setPromo({
            ...promo,
            featuredKicker: patch.kicker,
            featuredTitle: patch.heading,
            featuredNote: patch.note,
            featuredAction: patch.action,
            featuredHref: patch.href,
          })
        }
      />

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" disabled={!canWrite || pending}>
          {pending ? text.admin.saving : text.admin.save}
        </Button>
        {error ? <p className="text-sm text-destructive">{error}</p> : null}
        {notice ? <p className="text-sm text-[#067647] dark:text-[#8dcea8]">{notice}</p> : null}
      </div>
      <ConfirmDialog
        open={ask}
        onOpenChange={setAsk}
        message="Нүүрийг хадгалах уу?"
        confirmLabel={text.admin.save}
        pendingLabel={text.admin.saving}
        pending={pending}
        onConfirm={() => void save()}
      />
    </form>
  );
}

function Field({
  label,
  value,
  disabled,
  onChange,
}: {
  label: string;
  value: string;
  disabled: boolean;
  onChange: (value: string) => void;
}) {
  return (
    <div className="grid gap-2">
      <Label>{label}</Label>
      <Input value={value} disabled={disabled} onChange={(event) => onChange(event.target.value)} />
    </div>
  );
}

function Note({
  label,
  value,
  disabled,
  onChange,
}: {
  label: string;
  value: string;
  disabled: boolean;
  onChange: (value: string) => void;
}) {
  return (
    <div className="grid gap-2 sm:col-span-2">
      <Label>{label}</Label>
      <Textarea value={value} disabled={disabled} rows={3} onChange={(event) => onChange(event.target.value)} />
    </div>
  );
}

function CardFields({
  title,
  kicker,
  heading,
  note,
  action,
  href,
  disabled,
  onChange,
}: {
  title: string;
  kicker: string;
  heading: string;
  note: string;
  action: string;
  href: string;
  disabled: boolean;
  onChange: (patch: { kicker: string; heading: string; note: string; action: string; href: string }) => void;
}) {
  const current = { kicker, heading, note, action, href };
  return (
    <section className="overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10">
      <div className="border-b px-5 py-4">
        <h2 className="text-base font-medium">{title}</h2>
      </div>
      <div className="grid gap-4 px-5 py-5 sm:grid-cols-2">
        <Field label={text.admin.homeKicker} value={kicker} disabled={disabled} onChange={(next) => onChange({ ...current, kicker: next })} />
        <Field label={text.admin.homeAction} value={action} disabled={disabled} onChange={(next) => onChange({ ...current, action: next })} />
        <div className="sm:col-span-2">
          <Field label={text.name} value={heading} disabled={disabled} onChange={(next) => onChange({ ...current, heading: next })} />
        </div>
        <Note label={text.about} value={note} disabled={disabled} onChange={(next) => onChange({ ...current, note: next })} />
        <div className="sm:col-span-2">
          <Field label={text.admin.homeLink} value={href} disabled={disabled} onChange={(next) => onChange({ ...current, href: next })} />
          <p className="mt-1 text-xs text-muted-foreground">{text.admin.homeLinkPlaceholder}</p>
        </div>
      </div>
    </section>
  );
}
