import { PageIntro } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { buildMetadata } from "@/lib/seo";
import { assertLocale, getDictionary } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/insights">) {
  const lang = assertLocale((await params).lang);
  const t = getDictionary(lang).insights;
  return buildMetadata({ lang, title: t.metaTitle, description: t.metaDescription, path: "/insights" });
}

export default async function InsightsPage({ params }: PageProps<"/[lang]/insights">) {
  const lang = assertLocale((await params).lang);
  const t = getDictionary(lang).insights;

  return (
    <>
      <PageIntro eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />

      <section className="pb-16 sm:pb-20 lg:pb-24">
        <Container className="flex max-w-3xl flex-col gap-8">
          <div className="flex flex-col gap-3 rounded-card border border-sand bg-surface p-8 sm:p-10">
            <h2 className="font-display text-heading-sm font-light text-ink">{t.pendingTitle}</h2>
            <p className="font-body text-body font-normal text-stone">{t.pendingBody}</p>
          </div>

          <div className="flex flex-col gap-4">
            <span className="font-body text-caption font-normal uppercase tracking-[0.12em] text-stone">
              {t.plannedTopics}
            </span>
            <ul className="flex flex-wrap gap-3">
              {t.topics.map((topic) => (
                <li
                  key={topic}
                  className="rounded-full border border-sand bg-pale-sand px-5 py-2.5 font-body text-body-sm font-normal text-ink"
                >
                  {topic}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <ClosingCTA lang={lang} title={t.cta.title} subtitle={t.cta.subtitle} />
    </>
  );
}
