"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useLayoutEffect, useState } from "react";
import { cn } from "@/lib/utils";

const storageKey = "lyb-theme";

export function ThemeBoot() {
  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", localStorage.getItem(storageKey) === "dark");
  }, []);
  return null;
}

export function ThemeToggle({ className }: { className?: string }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggle() {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem(storageKey, next ? "dark" : "light");
    setDark(next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={dark}
      aria-label={dark ? "Гэрэлтэй горим" : "Бараан горим"}
      className={cn(
        "grid size-9 place-items-center rounded-full text-current transition-colors hover:bg-current/10",
        className,
      )}
    >
      {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </button>
  );
}
