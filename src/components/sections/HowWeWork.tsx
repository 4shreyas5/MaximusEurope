import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getDictionary, type Locale } from "@/lib/i18n";

export function HowWeWork({ lang }: { lang: Locale }) {
  const t = getDictionary(lang).home.how;
  const steps = getDictionary(lang).howPage.steps;
  return (
    <section id="how-we-work" className="scroll-mt-20 py-16 sm:py-20 lg:py-24">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={t.title}
          subtitle={t.subtitle}
        />

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {steps.map((step, index) => (
            <div key={step.name} className="flex flex-col gap-4">
              <span className="font-display text-heading font-light text-stone">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display text-subheading font-light text-ink">
                {step.name}
              </h3>
              <p className="font-body text-body font-normal text-stone">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
