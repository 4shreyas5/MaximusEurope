import { notFound } from "next/navigation";
import { hasLocale } from "./config";
import { en } from "./dictionaries/en";
import { nl } from "./dictionaries/nl";
import type { Locale } from "./config";

export type { Dictionary } from "./dictionaries/en";
export * from "./config";

const dictionaries = { en, nl } as const;

export function getDictionary(lang: Locale) {
  return dictionaries[lang];
}

/** Narrow a route param to a Locale, rendering the 404 page otherwise. */
export function assertLocale(lang: string): Locale {
  if (!hasLocale(lang)) notFound();
  return lang;
}
