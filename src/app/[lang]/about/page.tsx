import Link from "next/link";
import { PageIntro } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { StatementBand } from "@/components/sections/StatementBand";
import { services } from "@/lib/site-config";
import { buildMetadata } from "@/lib/seo";
import { assertLocale, getDictionary, localizePath } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">) {
  const lang = assertLocale((await params).lang);
  const t = getDictionary(lang).about;
  return buildMetadata({ lang, title: t.metaTitle, description: t.metaDescription, path: "/about" });
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const lang = assertLocale((await params).lang);
  const t = getDictionary(lang).about;

  return (
    <>
      <PageIntro eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />

      <section className="pb-16 sm:pb-20">
        <Container className="flex max-w-3xl flex-col gap-16">
          <div className="flex flex-col gap-4">
            <h2 className="font-display text-heading-sm font-light text-ink">{t.whatWeDo.title}</h2>
            <p className="font-body text-body font-normal text-stone">{t.whatWeDo.body}</p>
            <Link
              href={localizePath(lang, "/services")}
              className="inline-flex w-fit items-center gap-2 font-body text-body-sm font-normal text-ink underline decoration-sand underline-offset-4 transition-opacity hover:opacity-70"
            >
              {t.whatWeDo.link} <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="font-display text-heading-sm font-light text-ink">{t.problems.title}</h2>
            <p className="font-body text-body font-normal text-stone">{t.problems.body}</p>
          </div>
        </Container>
      </section>

      <StatementBand lines={t.statement.lines} subtitle={t.statement.subtitle} />

      <section className="bg-bay-mist py-16 sm:py-20">
        <Container className="flex max-w-3xl flex-col gap-16">
          <div className="flex flex-col gap-4">
            <h2 className="font-display text-heading-sm font-light text-ink">{t.approach.title}</h2>
            <p className="font-body text-body font-normal text-ink">
              {t.approach.before}{" "}
              <Link
                href={localizePath(lang, "/why-maximus")}
                className="text-ink underline decoration-bay-deep underline-offset-4 transition-opacity hover:opacity-70"
              >
                {t.approach.link}
              </Link>
              {t.approach.after}
            </p>
          </div>

          <div className="flex flex-col gap-4 border-t border-bay/30 pt-8">
            <h2 className="font-display text-heading-sm font-light text-ink">{t.recruitment.title}</h2>
            <p className="font-body text-body font-normal text-ink">{t.recruitment.body}</p>
          </div>
        </Container>
      </section>

      <ClosingCTA lang={lang} title={t.cta.title} subtitle={t.cta.subtitle(services.length)} />
    </>
  );
}
