import { PageIntro } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { buildMetadata } from "@/lib/seo";
import { assertLocale, getDictionary } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/how-we-work">) {
  const lang = assertLocale((await params).lang);
  const t = getDictionary(lang).howPage;
  return buildMetadata({ lang, title: t.metaTitle, description: t.metaDescription, path: "/how-we-work" });
}

export default async function HowWeWorkPage({ params }: PageProps<"/[lang]/how-we-work">) {
  const lang = assertLocale((await params).lang);
  const t = getDictionary(lang).howPage;

  return (
    <>
      <PageIntro eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />

      <section className="pb-16 sm:pb-20 lg:pb-24">
        <Container>
          <div className="flex flex-col divide-y divide-sand border-t border-sand">
            {t.steps.map((step, index) => (
              <div
                key={step.name}
                className="flex flex-col gap-4 py-8 sm:flex-row sm:items-baseline sm:gap-10 sm:py-10"
              >
                <span className="font-display text-heading font-light text-stone sm:w-20">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="flex flex-col gap-2 sm:max-w-xl">
                  <h2 className="font-display text-heading-sm font-light text-ink">{step.name}</h2>
                  <p className="font-body text-body font-normal text-stone">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ClosingCTA lang={lang} title={t.cta.title} subtitle={t.cta.subtitle} />
    </>
  );
}
