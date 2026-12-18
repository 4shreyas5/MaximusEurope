/**
 * Locale configuration and URL helpers. Pure functions only — this module is
 * imported by the proxy, server components and client components alike.
 */

export const locales = ["nl", "en"] as const;
export type Locale = (typeof locales)[number];

/** Dutch is the default experience for first-time visitors. */
export const defaultLocale: Locale = "nl";

/** Cookie that stores an explicit language choice made via the switcher. */
export const LOCALE_COOKIE = "NEXT_LOCALE";
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export const localeMeta: Record<Locale, { label: string; name: string; ogLocale: string }> = {
  nl: { label: "NL", name: "Nederlands", ogLocale: "nl_NL" },
  en: { label: "EN", name: "English", ogLocale: "en_GB" },
};

export function hasLocale(value: string | undefined | null): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

/**
 * Internal route keys (the folder names under app/[lang]) and the public
 * slug used for each locale. English slugs equal the internal keys.
 */
export const routeKeys = [
  "about",
  "services",
  "industries",
  "why-maximus",
  "how-we-work",
  "careers",
  "insights",
  "contact",
  "privacy",
  "terms",
] as const;
export type RouteKey = (typeof routeKeys)[number];

export const routeSlugs: Record<Locale, Record<RouteKey, string>> = {
  en: {
    about: "about",
    services: "services",
    industries: "industries",
    "why-maximus": "why-maximus",
    "how-we-work": "how-we-work",
    careers: "careers",
    insights: "insights",
    contact: "contact",
    privacy: "privacy",
    terms: "terms",
  },
  nl: {
    about: "over-ons",
    services: "diensten",
    industries: "sectoren",
    "why-maximus": "waarom-maximus",
    "how-we-work": "hoe-wij-werken",
    careers: "carrieres",
    insights: "inzichten",
    contact: "contact",
    privacy: "privacybeleid",
    terms: "voorwaarden",
  },
};

/** Resolve a slug from any locale to its internal route key. */
export function routeKeyFromSlug(slug: string): RouteKey | undefined {
  for (const locale of locales) {
    for (const key of routeKeys) {
      if (routeSlugs[locale][key] === slug) return key;
    }
  }
  return undefined;
}

/**
 * Build the public, localized path for an internal path.
 *   localizePath("nl", "/services/sales-bpo") -> "/nl/diensten/sales-bpo"
 *   localizePath("en", "/")                   -> "/en"
 */
export function localizePath(lang: Locale, internalPath: string): string {
  const segments = internalPath.split("/").filter(Boolean);
  if (segments.length > 0) {
    const key = routeKeyFromSlug(segments[0]);
    if (key) segments[0] = routeSlugs[lang][key];
  }
  return `/${[lang, ...segments].join("/")}`;
}

/** Convert the current public pathname into the equivalent path in another locale. */
export function switchLocalePath(pathname: string, target: Locale): string {
  const segments = pathname.split("/").filter(Boolean);
  if (hasLocale(segments[0])) segments.shift();
  return localizePath(target, `/${segments.join("/")}`);
}

export function localeFromPathname(pathname: string): Locale {
  const first = pathname.split("/").filter(Boolean)[0];
  return hasLocale(first) ? first : defaultLocale;
}
