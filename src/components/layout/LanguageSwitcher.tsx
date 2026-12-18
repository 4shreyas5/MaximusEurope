"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LOCALE_COOKIE,
  LOCALE_COOKIE_MAX_AGE,
  localeMeta,
  locales,
  switchLocalePath,
  type Locale,
} from "@/lib/i18n/config";

function rememberLocale(locale: Locale) {
  try {
    document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${LOCALE_COOKIE_MAX_AGE}; samesite=lax`;
  } catch {
    // Cookies unavailable — the URL still carries the language.
  }
}

/** Minimal "NL | EN" toggle. Links to the equivalent page in the other language. */
export function LanguageSwitcher({
  lang,
  ariaLabel,
  switchLabels,
  onNavigate,
  className = "",
}: {
  lang: Locale;
  ariaLabel: string;
  switchLabels: Record<Locale, string>;
  onNavigate?: () => void;
  className?: string;
}) {
  const pathname = usePathname() || `/${lang}`;

  return (
    <div role="group" aria-label={ariaLabel} className={`flex items-center ${className}`}>
      {locales.map((locale, index) => {
        const active = locale === lang;
        const base =
          "relative px-1.5 py-2 font-body text-caption font-normal uppercase tracking-[0.12em] transition-colors duration-200";

        return (
          <span key={locale} className="flex items-center">
            {index > 0 ? (
              <span aria-hidden="true" className="text-sand">
                |
              </span>
            ) : null}
            {active ? (
              <span aria-current="true" lang={locale} className={`${base} text-ink`}>
                {localeMeta[locale].label}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-1.5 bottom-1 h-px bg-bay-deep"
                />
              </span>
            ) : (
              <Link
                href={switchLocalePath(pathname, locale)}
                hrefLang={locale}
                lang={locale}
                aria-label={switchLabels[locale]}
                onClick={() => {
                  rememberLocale(locale);
                  onNavigate?.();
                }}
                className={`${base} text-stone hover:text-ink after:absolute after:inset-x-1.5 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-sand after:transition-transform after:duration-200 hover:after:scale-x-100`}
              >
                {localeMeta[locale].label}
              </Link>
            )}
          </span>
        );
      })}
    </div>
  );
}
