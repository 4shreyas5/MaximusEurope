import Link from "next/link";
import { PageIntro } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { services } from "@/lib/site-config";
import { accentClasses } from "@/lib/accents";
import { buildMetadata } from "@/lib/seo";
import { assertLocale, getDictionary, localizePath } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/services">) {
  const lang = assertLocale((await params).lang);
  const t = getDictionary(lang).services.list;
  return buildMetadata({ lang, title: t.metaTitle, description: t.metaDescription, path: "/services" });
}

export default async function ServicesPage({ params }: PageProps<"/[lang]/services">) {
  const lang = assertLocale((await params).lang);
  const dict = getDictionary(lang);
  const t = dict.services.list;

  return (
    <>
      <PageIntro eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />

      <section className="pb-16 sm:pb-20 lg:pb-24">
        <Container>
          <div className="flex flex-col divide-y divide-sand border-t border-sand">
            {services.map((service) => {
              const accent = accentClasses[service.accent];
              const item = dict.services.items[service.slug];

              return (
                <Link
                  key={service.slug}
                  href={localizePath(lang, `/services/${service.slug}`)}
                  className="group flex flex-col gap-4 py-8 transition-opacity hover:opacity-70 sm:flex-row sm:items-start sm:justify-between sm:gap-10 sm:py-10"
                >
                  <div className="flex flex-col gap-3 sm:w-1/2 sm:flex-row sm:gap-6">
                    <span className="font-display text-heading font-light text-stone">
                      {service.number}
                    </span>
                    <div className="flex flex-col gap-2">
                      <span className={`h-1 w-8 rounded-full ${accent.mark}`} aria-hidden="true" />
                      <h2 className="font-display text-heading-sm font-light text-ink">{item.name}</h2>
                      <p className="font-body text-body font-normal text-stone">{item.summary}</p>
                    </div>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-2 font-body text-body-sm font-normal text-ink underline decoration-sand underline-offset-4">
                    {dict.common.viewService} <span aria-hidden="true">→</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      <ClosingCTA lang={lang} title={t.cta.title} subtitle={t.cta.subtitle} />
    </>
  );
}
