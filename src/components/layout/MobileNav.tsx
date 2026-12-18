"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import type { Locale } from "@/lib/i18n/config";
import { LanguageSwitcher } from "./LanguageSwitcher";

type MobileNavProps = {
  lang: Locale;
  nav: { label: string; href: string }[];
  contactHref: string;
  homeHref: string;
  labels: {
    open: string;
    close: string;
    panel: string;
    contact: string;
    home: string;
    language: string;
    switchTo: Record<Locale, string>;
  };
};

export function MobileNav({ lang, nav, contactHref, homeHref, labels }: MobileNavProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        aria-label={labels.open}
        className="flex h-9 w-9 flex-col items-center justify-center gap-[5px]"
      >
        <span className="h-px w-5 bg-ink" />
        <span className="h-px w-5 bg-ink" />
      </button>

      {open ? (
        <div
          id="mobile-nav-panel"
          role="dialog"
          aria-modal="true"
          aria-label={labels.panel}
          className="fixed inset-0 z-50 flex flex-col bg-ivory"
        >
          <div className="flex items-center justify-between px-6 py-5">
            <Logo href={homeHref} ariaLabel={labels.home} onClick={() => setOpen(false)} />
            <div className="flex items-center gap-3">
              <LanguageSwitcher
                lang={lang}
                ariaLabel={labels.language}
                switchLabels={labels.switchTo}
                onNavigate={() => setOpen(false)}
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={labels.close}
                className="flex h-9 w-9 items-center justify-center"
              >
                <span className="relative block h-5 w-5">
                  <span className="absolute top-1/2 left-0 h-px w-5 -translate-y-1/2 rotate-45 bg-ink" />
                  <span className="absolute top-1/2 left-0 h-px w-5 -translate-y-1/2 -rotate-45 bg-ink" />
                </span>
              </button>
            </div>
          </div>

          <nav className="flex flex-1 flex-col items-start justify-center gap-8 px-8">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="font-display text-heading-sm font-light text-ink"
              >
                {item.label}
              </Link>
            ))}
            <Button href={contactHref} variant="primary" onClick={() => setOpen(false)} className="mt-4">
              {labels.contact}
            </Button>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
