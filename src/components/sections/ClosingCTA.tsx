import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { EditorialDivider } from "@/components/ui/EditorialDivider";
import { getDictionary, localizePath, type Locale } from "@/lib/i18n";

type ClosingCTAProps = {
  lang: Locale;
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
};

export function ClosingCTA({ lang, title, subtitle, ctaLabel, ctaHref }: ClosingCTAProps) {
  const t = getDictionary(lang).closingCta;

  return (
    <section id="contact" className="scroll-mt-20 bg-surface py-16 sm:py-20 lg:py-24">
      <Container className="flex flex-col items-center gap-10 text-center">
        <EditorialDivider className="w-full max-w-xs" />

        <h2 className="max-w-xl text-balance font-display text-heading font-light text-ink">
          {title ?? t.title}
        </h2>

        <p className="max-w-md text-balance font-body text-body font-normal text-stone">
          {subtitle ?? t.subtitle}
        </p>

        <Button href={ctaHref ?? localizePath(lang, "/contact")} variant="primary">
          {ctaLabel ?? t.ctaLabel}
        </Button>
      </Container>
    </section>
  );
}
