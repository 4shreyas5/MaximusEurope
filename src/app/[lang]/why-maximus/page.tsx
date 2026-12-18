import { PageIntro } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { buildMetadata } from "@/lib/seo";
import { assertLocale, getDictionary } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/why-maximus">) {
  const lang = assertLocale((await params).lang);
  const t = getDictionary(lang).whyPage;
  return buildMetadata({ lang, title: t.metaTitle, description: t.metaDescription, path: "/why-maximus" });
}

export default async function WhyMaximusPage({ params }: PageProps<"/[lang]/why-maximus">) {
  const lang = assertLocale((await params).lang);
  const t = getDictionary(lang).whyPage;

  return (
    <>
      <PageIntro eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />

      <section className="bg-bay-mist py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2">
            {t.reasons.map((reason) => (
              <div key={reason.name} className="flex flex-col gap-3">
                <span className="h-1 w-8 rounded-full bg-bay" aria-hidden="true" />
                <h2 className="font-display text-subheading font-light text-ink">{reason.name}</h2>
                <p className="font-body text-body font-normal text-ink">{reason.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ClosingCTA lang={lang} title={t.cta.title} subtitle={t.cta.subtitle} />
    </>
  );
}
