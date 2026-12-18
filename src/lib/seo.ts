import type { Metadata } from "next";
import { siteConfig } from "./site-config";
import { defaultLocale, localeMeta, localizePath, locales, type Locale } from "./i18n/config";

/**
 * @param path Internal (English-slug) path, e.g. "/services/sales-bpo" or "/".
 *             It is localized per language for canonical + hreflang URLs.
 */
export function buildMetadata({
  lang,
  title,
  description,
  path,
  noindex = false,
}: {
  lang: Locale;
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
}): Metadata {
  const fullTitle = `${title} — ${siteConfig.name}`;
  const canonical = localizePath(lang, path);

  const languages: Record<string, string> = Object.fromEntries(
    locales.map((locale) => [locale, localizePath(locale, path)]),
  );
  languages["x-default"] = localizePath(defaultLocale, path);

  return {
    title,
    description,
    alternates: { canonical, languages },
    robots: noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      title: fullTitle,
      description,
      url: canonical,
      siteName: siteConfig.name,
      type: "website",
      locale: localeMeta[lang].ogLocale,
      alternateLocale: locales.filter((l) => l !== lang).map((l) => localeMeta[l].ogLocale),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
