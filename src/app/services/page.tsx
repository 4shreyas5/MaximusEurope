import Link from "next/link";
import { PageIntro } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { services } from "@/lib/site-config";
import { accentClasses } from "@/lib/accents";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Services",
  description:
    "Four capabilities — Sales BPO, BPO Solutions, Call Center Services, and Recruitment & HR Consultancy — each scoped around a clear business outcome.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Services"
        title="Four capabilities, one accountable partner."
        subtitle="Each engagement is scoped around a clear business outcome, drawing on whichever of these capabilities your operation needs — separately or together."
      />

      <section className="pb-16 sm:pb-20 lg:pb-24">
        <Container>
          <div className="flex flex-col divide-y divide-sand border-t border-sand">
            {services.map((service) => {
              const accent = accentClasses[service.accent];

              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group flex flex-col gap-4 py-8 transition-opacity hover:opacity-70 sm:flex-row sm:items-start sm:justify-between sm:gap-10 sm:py-10"
                >
                  <div className="flex flex-col gap-3 sm:w-1/2 sm:flex-row sm:gap-6">
                    <span className="font-display text-heading font-light text-stone">
                      {service.number}
                    </span>
                    <div className="flex flex-col gap-2">
                      <span className={`h-1 w-8 rounded-full ${accent.mark}`} aria-hidden="true" />
                      <h2 className="font-display text-heading-sm font-light text-ink">
                        {service.name}
                      </h2>
                      <p className="font-body text-body font-normal text-stone">
                        {service.summary}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-2 font-body text-body-sm font-normal text-ink underline decoration-sand underline-offset-4">
                    View service <span aria-hidden="true">→</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      <ClosingCTA
        title="Not sure which capability fits?"
        subtitle="Tell us what your operation looks like today and we'll help you work out where a partner adds the most leverage."
      />
    </>
  );
}
