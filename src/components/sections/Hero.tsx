import { Fragment } from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SignatureMark } from "@/components/ui/SignatureMark";
import { getDictionary, localizePath, type Locale } from "@/lib/i18n";
import { HeroVisual } from "./HeroVisual";

export function Hero({ lang }: { lang: Locale }) {
  const t = getDictionary(lang).home.hero;

  return (
    <section className="relative overflow-hidden">
      {/* Desktop composition — asymmetric, bleeds past the content grid */}
      <HeroVisual className="pointer-events-none absolute top-4 right-0 hidden h-110 w-110 translate-x-1/5 lg:block xl:h-130 xl:w-130" />

      <Container className="relative flex flex-col items-center gap-8 pt-20 pb-16 text-center sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24">
        <SignatureMark className="h-7 w-14 text-bay" />
        <span className="sr-only">Maximus</span>

        <h1 className="max-w-3xl text-balance font-display text-heading font-light text-ink sm:text-display">
          {t.titleLines.map((line, index) => (
            <Fragment key={line}>
              {line}
              {index < t.titleLines.length - 1 ? <br /> : null}
            </Fragment>
          ))}
        </h1>

        <p className="max-w-lg text-balance font-body text-body font-normal text-ink">{t.body}</p>

        <div className="mt-2 flex flex-col items-center gap-4 sm:flex-row">
          <Button href={localizePath(lang, "/contact")} variant="primary">
            {t.primaryCta}
          </Button>
          <Button href="#services" variant="ghost">
            {t.secondaryCta}
          </Button>
        </div>

        {/* Mobile/tablet — simplified, sits below the content rather than behind it */}
        <HeroVisual simplified className="mt-4 h-44 w-44 lg:hidden" />
      </Container>
    </section>
  );
}
