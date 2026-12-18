"use client";

import { usePathname } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { localeFromPathname, localizePath, type Locale } from "@/lib/i18n/config";
import type { StatusCopy } from "@/lib/i18n/status-copy";

/** Localized 404 / error screen. Reads the language from the URL. */
export function StatusPage({
  copy,
  onRetry,
}: {
  copy: Record<Locale, StatusCopy>;
  onRetry?: () => void;
}) {
  const lang = localeFromPathname(usePathname());
  const t = copy[lang];

  return (
    <section className="pt-16 pb-20 sm:pt-20 sm:pb-28">
      <Container className="flex max-w-3xl flex-col items-start gap-6">
        <span className="font-body text-caption font-normal uppercase tracking-[0.12em] text-bay-deep">
          {t.eyebrow}
        </span>
        <h1 className="text-balance font-display text-heading-sm font-light text-ink sm:text-heading">
          {t.title}
        </h1>
        <p className="max-w-2xl text-balance font-body text-body font-normal text-ink">{t.body}</p>
        <div className="flex flex-col gap-4 sm:flex-row">
          {onRetry && t.retry ? (
            <Button variant="primary" onClick={onRetry}>
              {t.retry}
            </Button>
          ) : null}
          <Button href={localizePath(lang, "/")} variant={onRetry ? "ghost" : "primary"}>
            {t.cta}
          </Button>
        </div>
      </Container>
    </section>
  );
}
