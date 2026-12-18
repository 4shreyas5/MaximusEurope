import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { services, siteConfig, serviceSlugs, type ServiceSlug } from "@/lib/site-config";
import { accentClasses } from "@/lib/accents";
import { buildMetadata } from "@/lib/seo";
import { assertLocale, getDictionary, localizePath } from "@/lib/i18n";

function isServiceSlug(slug: string): slug is ServiceSlug {
  return (serviceSlugs as readonly string[]).includes(slug);
}

// Unknown slugs are treated as unmatched URLs and get the localized 404 page.
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/services/[slug]">) {
  const { lang: rawLang, slug } = await params;
  const lang = assertLocale(rawLang);
  if (!isServiceSlug(slug)) return {};
  const item = getDictionary(lang).services.items[slug];

  return buildMetadata({
    lang,
    title: item.name,
    description: item.intro,
    path: `/services/${slug}`,
  });
}

export default async function ServiceDetailPage({ params }: PageProps<"/[lang]/services/[slug]">) {
  const { lang: rawLang, slug } = await params;
  const lang = assertLocale(rawLang);
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  const dict = getDictionary(lang);
  const t = dict.services.detail;
  const copy = dict.services.items[service.slug];
  const otherServices = services.filter((item) => item.slug !== service.slug);
  const isRecruitment = service.slug === "recruitment-hr";
  const accent = accentClasses[service.accent];

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: copy.name,
    description: copy.intro,
    inLanguage: lang,
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      <section className="pt-10 sm:pt-12">
        <Container>
          <Link
            href={localizePath(lang, "/services")}
            className="inline-flex items-center gap-2 font-body text-body-sm font-normal text-stone transition-opacity hover:opacity-70"
          >
            <span aria-hidden="true">←</span> {dict.common.allServices}
          </Link>
        </Container>
      </section>

      <PageIntro
        eyebrow={`${dict.common.servicePrefix} ${service.number}`}
        title={copy.name}
        subtitle={copy.intro}
      />

      <section className="pb-16 sm:pb-20">
        <Container className="flex flex-col gap-16">
          <div className="flex flex-col gap-6">
            <span className={`h-1 w-10 rounded-full ${accent.mark}`} aria-hidden="true" />
            <h2 className="font-display text-heading-sm font-light text-ink">{t.included}</h2>
            <ul className="grid grid-cols-1 gap-x-10 gap-y-4 sm:grid-cols-2">
              {copy.detailCapabilities.map((capability) => (
                <li
                  key={capability}
                  className="border-t border-sand pt-4 font-body text-body font-normal text-ink"
                >
                  {capability}
                </li>
              ))}
            </ul>
          </div>

          {isRecruitment ? (
            <div className={`flex flex-col gap-3 rounded-card p-8 sm:p-10 ${accent.tint}`}>
              <h2 className="font-display text-heading-sm font-light text-ink">{t.recruitmentTitle}</h2>
              <p className="max-w-2xl font-body text-body font-normal text-ink">{t.recruitmentBody}</p>
            </div>
          ) : (
            <div className={`flex flex-col gap-3 rounded-card p-8 sm:p-10 ${accent.tint}`}>
              <p className="max-w-2xl text-balance font-display text-subheading font-light text-ink">
                {copy.outcome}
              </p>
            </div>
          )}

          <div className="flex flex-col gap-3 border-t border-sand pt-8">
            <span className="font-body text-caption font-normal uppercase tracking-[0.12em] text-bay-deep">
              {t.exploreOthers}
            </span>
            <div className="flex flex-wrap gap-x-8 gap-y-2">
              {otherServices.map((item) => (
                <Link
                  key={item.slug}
                  href={localizePath(lang, `/services/${item.slug}`)}
                  className="font-body text-body-sm font-normal text-ink underline decoration-sand underline-offset-4 transition-opacity hover:opacity-70"
                >
                  {dict.services.items[item.slug].name}
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <ClosingCTA lang={lang} title={t.ctaTitle(copy.name)} subtitle={t.ctaSubtitle} />
    </>
  );
}
