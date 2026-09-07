import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SignatureMark } from "@/components/ui/SignatureMark";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <SignatureMark className="pointer-events-none absolute -top-16 -right-20 h-70 w-140 text-ink/[0.035] sm:-top-20 sm:-right-24 sm:h-90 sm:w-180" />

      <Container className="relative flex flex-col items-center gap-8 pt-20 pb-16 text-center sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24">
        <SignatureMark className="h-7 w-14 text-stone" />
        <span className="sr-only">Maximus</span>

        <h1 className="max-w-3xl text-balance font-display text-heading font-light text-ink sm:text-display">
          Business solutions
          <br />
          built for performance.
        </h1>

        <p className="max-w-lg text-balance font-body text-body font-normal text-ink">
          Sales outsourcing, BPO, customer operations and recruitment solutions
          designed to help organizations scale internationally.
        </p>

        <div className="mt-2 flex flex-col items-center gap-4 sm:flex-row">
          <Button href="/contact" variant="primary">
            Talk to Maximus
          </Button>
          <Button href="#services" variant="ghost">
            Explore Solutions
          </Button>
        </div>
      </Container>
    </section>
  );
}
