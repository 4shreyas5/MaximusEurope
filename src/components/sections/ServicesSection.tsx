import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/lib/site-config";
import { accentClasses } from "@/lib/accents";

export function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-20 bg-surface py-16 sm:py-20 lg:py-24">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow="What we do"
          title="Four capabilities, one accountable partner."
          subtitle="Each engagement is scoped around a clear business outcome — not a generic service tier."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
          {services.map((service) => {
            const accent = accentClasses[service.accent];
            const isFeatured = service.accent === "bay";

            return (
              <article
                key={service.slug}
                className={`flex flex-col gap-4 rounded-card p-7 sm:p-8 ${
                  isFeatured ? accent.tint : "bg-ivory"
                }`}
              >
                <span className={`h-1 w-10 rounded-full ${accent.mark}`} aria-hidden="true" />

                <span className="font-display text-heading font-light text-stone sm:text-display">
                  {service.number}
                </span>

                <div className="flex flex-col gap-3">
                  <h3 className="font-display text-heading-sm font-light text-ink">
                    {service.name}
                  </h3>
                  <p className="font-body text-body font-normal text-stone">
                    {service.summary}
                  </p>
                </div>

                <ul className="flex flex-wrap gap-2">
                  {service.capabilities.map((capability) => (
                    <li
                      key={capability}
                      className="rounded-full border border-sand px-3 py-1.5 font-body text-caption font-normal text-stone"
                    >
                      {capability}
                    </li>
                  ))}
                </ul>

                <p className="font-body text-body-sm font-normal text-ink">
                  {service.outcome}
                </p>

                <Link
                  href={`/services/${service.slug}`}
                  className="mt-auto inline-flex items-center gap-2 font-body text-body-sm font-normal text-ink underline decoration-sand underline-offset-4 transition-opacity hover:opacity-60"
                >
                  Learn more <span aria-hidden="true">→</span>
                </Link>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
