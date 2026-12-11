"use client";

import { useSyncExternalStore, type ReactNode } from "react";

export type Lang = "en" | "fr";

const listeners = new Set<() => void>();
let current: Lang | null = null;

function read(): Lang {
  if (current) return current;
  try {
    const saved = localStorage.getItem("lang");
    if (saved === "en" || saved === "fr") return (current = saved);
  } catch {}
  return (current = navigator.language.startsWith("fr") ? "fr" : "en");
}

function subscribe(cb: () => void): () => void {
  listeners.add(cb);
  document.documentElement.lang = read();
  return () => {
    listeners.delete(cb);
  };
}

export function useLang(): Lang {
  return useSyncExternalStore(subscribe, read, () => "en" as const);
}

/** Text in both languages: <T en="Hello" fr="Bonjour" /> */
export function T({ en, fr }: { en: ReactNode; fr: ReactNode }): ReactNode {
  return useLang() === "fr" ? fr : en;
}

export function LangToggle(): ReactNode {
  const lang = useLang();
  const next: Lang = lang === "en" ? "fr" : "en";
  return (
    <button
      type="button"
      onClick={() => {
        current = next;
        try {
          localStorage.setItem("lang", next);
        } catch {}
        document.documentElement.lang = next;
        listeners.forEach((l) => l());
      }}
      aria-label={next === "fr" ? "Passer en français" : "Switch to English"}
      className="focus-ring inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-background text-xs font-semibold text-foreground ring-1 ring-foreground/8"
    >
      {next.toUpperCase()}
    </button>
  );
}
