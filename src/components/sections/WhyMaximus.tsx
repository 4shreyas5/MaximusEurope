import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getDictionary, type Locale } from "@/lib/i18n";

export function WhyMaximus({ lang }: { lang: Locale }) {
  const t = getDictionary(lang).home.why;
  return (
    <section id="why-maximus" className="scroll-mt-20 bg-bay-mist py-16 sm:py-20 lg:py-24">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={t.title}
          subtitle={t.subtitle}
          align="left"
        />

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-8">
          {t.pillars.map((pillar, index) => (
            <div key={pillar.name} className="flex flex-col gap-4">
              <span className="font-display text-heading font-light text-bay-deep">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display text-subheading font-light text-ink">
                {pillar.name}
              </h3>
              <p className="font-body text-body font-normal text-ink">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
