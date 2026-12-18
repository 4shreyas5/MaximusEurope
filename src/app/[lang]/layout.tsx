import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { siteConfig } from "@/lib/site-config";
import { getDictionary, hasLocale, locales, localeMeta, localizePath, defaultLocale } from "@/lib/i18n";
import { serifDisplay, sansBody } from "../fonts";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang);
  const title = `${siteConfig.name} — ${t.meta.tagline}`;

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: title,
      template: `%s — ${siteConfig.name}`,
    },
    description: t.meta.description,
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title,
      description: t.meta.description,
      locale: localeMeta[lang].ogLocale,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: t.meta.description,
    },
    alternates: {
      canonical: localizePath(lang, "/"),
      languages: {
        ...Object.fromEntries(locales.map((locale) => [locale, localizePath(locale, "/")])),
        "x-default": localizePath(defaultLocale, "/"),
      },
    },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    description: t.meta.description,
    url: siteConfig.url,
  };

  return (
    <html
      lang={lang}
      className={`${serifDisplay.variable} ${sansBody.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-ivory text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-6 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-surface"
        >
          {t.common.skipToContent}
        </a>
        <Header lang={lang} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer lang={lang} />
      </body>
    </html>
  );
}
