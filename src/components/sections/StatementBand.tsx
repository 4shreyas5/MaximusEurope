import { Fragment } from "react";
import { Container } from "@/components/ui/Container";
import { SignatureMark } from "@/components/ui/SignatureMark";

export function StatementBand({
  lines,
  subtitle,
}: {
  lines: string[];
  subtitle?: string;
}) {
  return (
    <section className="bg-ink py-20 sm:py-24 lg:py-28">
      <Container className="flex flex-col items-center gap-8 text-center">
        <SignatureMark className="h-6 w-12 text-cream/50" />

        <h2 className="max-w-2xl text-balance font-display text-heading font-light text-cream sm:text-display">
          {lines.map((line, index) => (
            <Fragment key={line}>
              {line}
              {index < lines.length - 1 ? <br /> : null}
            </Fragment>
          ))}
        </h2>

        {subtitle ? (
          <p className="max-w-sm text-balance font-body text-body font-normal text-cream/60">
            {subtitle}
          </p>
        ) : null}
      </Container>
    </section>
  );
}
