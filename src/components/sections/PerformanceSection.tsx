import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getDictionary, type Locale } from "@/lib/i18n";

export function PerformanceSection({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  const copy = t.home.performance;
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <Container className="flex flex-col gap-12 rounded-card border-t-2 border-t-bay bg-surface p-8 sm:p-12">
        <SectionHeading
          eyebrow={copy.eyebrow}
          title={copy.title}
          subtitle={copy.subtitle}
          align="left"
        />

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
          {t.performance.commitments.map((commitment) => (
            <div key={commitment.name} className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-bay" aria-hidden="true" />
                <h3 className="font-body text-body font-normal text-ink">
                  {commitment.name}
                </h3>
              </div>
              <p className="font-body text-body-sm font-normal text-stone">
                {commitment.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
