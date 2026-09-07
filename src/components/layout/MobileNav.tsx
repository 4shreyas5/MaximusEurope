"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { primaryNav } from "@/lib/site-config";
import { Logo } from "@/components/ui/Logo";

export function MobileNav() {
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
        aria-label="Open menu"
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
          aria-label="Site navigation"
          className="fixed inset-0 z-50 flex flex-col bg-cream"
        >
          <div className="flex items-center justify-between px-6 py-5">
            <Logo onClick={() => setOpen(false)} />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="flex h-9 w-9 items-center justify-center"
            >
              <span className="relative block h-5 w-5">
                <span className="absolute top-1/2 left-0 h-px w-5 -translate-y-1/2 rotate-45 bg-ink" />
                <span className="absolute top-1/2 left-0 h-px w-5 -translate-y-1/2 -rotate-45 bg-ink" />
              </span>
            </button>
          </div>

          <nav className="flex flex-1 flex-col items-start justify-center gap-8 px-8">
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="font-display text-heading-sm font-light text-ink"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-4 rounded-full bg-ink px-[18px] py-[10px] font-body text-body-sm font-normal text-cream"
            >
              Contact
            </Link>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
