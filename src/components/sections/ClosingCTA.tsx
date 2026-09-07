import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { EditorialDivider } from "@/components/ui/EditorialDivider";

type ClosingCTAProps = {
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
};

export function ClosingCTA({
  title = "Ready to talk about what performance could look like for you?",
  subtitle = "Tell us about your operations and where you need capacity, capability, or both.",
  ctaLabel = "Talk to Maximus",
  ctaHref = "/contact",
}: ClosingCTAProps) {
  return (
    <section id="contact" className="scroll-mt-20 bg-surface py-16 sm:py-20 lg:py-24">
      <Container className="flex flex-col items-center gap-10 text-center">
        <EditorialDivider className="w-full max-w-xs" />

        <h2 className="max-w-xl text-balance font-display text-heading font-light text-ink">
          {title}
        </h2>

        <p className="max-w-md text-balance font-body text-body font-normal text-stone">
          {subtitle}
        </p>

        <Button href={ctaHref} variant="primary">
          {ctaLabel}
        </Button>
      </Container>
    </section>
  );
}
