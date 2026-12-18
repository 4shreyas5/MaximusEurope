import { PageIntro } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { buildMetadata } from "@/lib/seo";
import { assertLocale, getDictionary } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/careers">) {
  const lang = assertLocale((await params).lang);
  const t = getDictionary(lang).careers;
  return buildMetadata({ lang, title: t.metaTitle, description: t.metaDescription, path: "/careers" });
}

export default async function CareersPage({ params }: PageProps<"/[lang]/careers">) {
  const lang = assertLocale((await params).lang);
  const t = getDictionary(lang).careers;

  return (
    <>
      <PageIntro eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />

      <section className="pb-16 sm:pb-20 lg:pb-24">
        <Container>
          <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-3">
            {t.values.map((value) => (
              <div key={value.name} className="flex flex-col gap-3 border-t border-sand pt-6">
                <h2 className="font-display text-subheading font-light text-ink">{value.name}</h2>
                <p className="font-body text-body font-normal text-stone">{value.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ClosingCTA lang={lang} title={t.cta.title} subtitle={t.cta.subtitle} ctaLabel={t.cta.ctaLabel} />
    </>
  );
}
