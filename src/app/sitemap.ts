import type { MetadataRoute } from "next";
import { siteConfig, services } from "@/lib/site-config";
import { defaultLocale, localizePath, locales } from "@/lib/i18n/config";

const staticRoutes = [
  { path: "/", priority: 1, changeFrequency: "monthly" as const },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/industries", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/why-maximus", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/how-we-work", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/careers", priority: 0.5, changeFrequency: "monthly" as const },
  { path: "/insights", priority: 0.5, changeFrequency: "weekly" as const },
  { path: "/contact", priority: 0.8, changeFrequency: "yearly" as const },
];


export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const entries = [
    ...staticRoutes,
    ...services.map((service) => ({
      path: `/services/${service.slug}`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    })),
  ];

  return entries.flatMap((entry) => {
    const languages: Record<string, string> = Object.fromEntries(
      locales.map((locale) => [locale, `${siteConfig.url}${localizePath(locale, entry.path)}`]),
    );
    languages["x-default"] = `${siteConfig.url}${localizePath(defaultLocale, entry.path)}`;

    return locales.map((locale) => ({
      url: `${siteConfig.url}${localizePath(locale, entry.path)}`,
      lastModified,
      changeFrequency: entry.changeFrequency,
      priority: entry.priority,
      alternates: { languages },
    }));
  });
}
