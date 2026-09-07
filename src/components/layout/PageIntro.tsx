import { Container } from "@/components/ui/Container";

export function PageIntro({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="pt-16 pb-12 sm:pt-20 sm:pb-16">
      <Container className="flex max-w-3xl flex-col gap-6">
        <span className="font-body text-caption font-normal uppercase tracking-[0.12em] text-bay-deep">
          {eyebrow}
        </span>
        <h1 className="text-balance font-display text-heading-sm font-light text-ink sm:text-heading">
          {title}
        </h1>
        {subtitle ? (
          <p className="max-w-2xl text-balance font-body text-body font-normal text-ink">
            {subtitle}
          </p>
        ) : null}
      </Container>
    </section>
  );
}
