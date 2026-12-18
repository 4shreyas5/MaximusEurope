import { PageIntro } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";
import { getDictionary, type Locale } from "@/lib/i18n";

export function LegalPlaceholder({
  lang,
  title,
  subtitle,
}: {
  lang: Locale;
  title: string;
  subtitle: string;
}) {
  const t = getDictionary(lang).legal;

  return (
    <>
      <PageIntro eyebrow={t.eyebrow} title={title} subtitle={subtitle} />

      <section className="pb-20 sm:pb-28">
        <Container className="max-w-3xl">
          <div className="flex flex-col gap-3 rounded-card border border-sand bg-surface p-8 sm:p-10">
            <h2 className="font-display text-heading-sm font-light text-ink">{t.placeholderTitle}</h2>
            <p className="font-body text-body font-normal text-stone">{t.placeholderBody}</p>
          </div>
        </Container>
      </section>
    </>
  );
}
