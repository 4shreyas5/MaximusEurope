/**
 * Language-neutral site data. All human-readable copy lives in
 * src/lib/i18n/dictionaries — this file holds only structure.
 */
export const siteConfig = {
  name: "MAXIMUS",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/+$/, ""),
};

export type ServiceAccent = "bay" | "sand" | "coastal" | "terracotta";

export const serviceSlugs = ["sales-bpo", "bpo-solutions", "call-center-services", "recruitment-hr"] as const;
export type ServiceSlug = (typeof serviceSlugs)[number];

export type Service = {
  number: string;
  slug: ServiceSlug;
  accent: ServiceAccent;
};

export const services: Service[] = [
  { number: "01", slug: "sales-bpo", accent: "bay" },
  { number: "02", slug: "bpo-solutions", accent: "sand" },
  { number: "03", slug: "call-center-services", accent: "coastal" },
  { number: "04", slug: "recruitment-hr", accent: "terracotta" },
];

/** Primary navigation, as internal route keys (localized via i18n config). */
export const primaryNavKeys = ["services", "industries", "why-maximus", "about"] as const;

/** Values of the contact form's "service interest" select. */
export const enquiryValues = ["general", ...serviceSlugs, "careers", "other"] as const;
export type EnquiryValue = (typeof enquiryValues)[number];
