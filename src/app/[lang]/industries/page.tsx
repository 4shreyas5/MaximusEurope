import { PageIntro } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { buildMetadata } from "@/lib/seo";
import { assertLocale, getDictionary } from "@/lib/i18n";

const tints = ["bg-bay-mist", "bg-pale-sand", "bg-coastal/15"];

export async function generateMetadata({ params }: PageProps<"/[lang]/industries">) {
  const lang = assertLocale((await params).lang);
  const t = getDictionary(lang).industries.page;
  return buildMetadata({ lang, title: t.metaTitle, description: t.metaDescription, path: "/industries" });
}

export default async function IndustriesPage({ params }: PageProps<"/[lang]/industries">) {
  const lang = assertLocale((await params).lang);
  const t = getDictionary(lang).industries.page;

  return (
    <>
      <PageIntro eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />

      <section className="pb-16 sm:pb-20 lg:pb-24">
        <Container>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.details.map((industry, index) => (
              <div
                key={industry.name}
                className={`flex flex-col gap-3 rounded-card p-6 ${tints[index % tints.length]}`}
              >
                <h2 className="font-display text-subheading font-light text-ink">{industry.name}</h2>
                <p className="font-body text-body-sm font-normal text-ink">{industry.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ClosingCTA lang={lang} title={t.cta.title} subtitle={t.cta.subtitle} />
    </>
  );
}
