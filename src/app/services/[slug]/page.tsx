import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { services, siteConfig } from "@/lib/site-config";
import { accentClasses } from "@/lib/accents";
import { buildMetadata } from "@/lib/seo";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return {};

  return buildMetadata({
    title: service.name,
    description: service.intro,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  const otherServices = services.filter((item) => item.slug !== service.slug);
  const isRecruitment = service.slug === "recruitment-hr";
  const accent = accentClasses[service.accent];

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.intro,
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      <section className="pt-10 sm:pt-12">
        <Container>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-body text-body-sm font-normal text-stone transition-opacity hover:opacity-70"
          >
            <span aria-hidden="true">←</span> All services
          </Link>
        </Container>
      </section>

      <PageIntro eyebrow={`Service ${service.number}`} title={service.name} subtitle={service.intro} />

      <section className="pb-16 sm:pb-20">
        <Container className="flex flex-col gap-16">
          <div className="flex flex-col gap-6">
            <span className={`h-1 w-10 rounded-full ${accent.mark}`} aria-hidden="true" />
            <h2 className="font-display text-heading-sm font-light text-ink">What&rsquo;s included</h2>
            <ul className="grid grid-cols-1 gap-x-10 gap-y-4 sm:grid-cols-2">
              {service.detailCapabilities.map((capability) => (
                <li
                  key={capability}
                  className="border-t border-sand pt-4 font-body text-body font-normal text-ink"
                >
                  {capability}
                </li>
              ))}
            </ul>
          </div>

          {isRecruitment ? (
            <div className={`flex flex-col gap-3 rounded-card p-8 sm:p-10 ${accent.tint}`}>
              <h2 className="font-display text-heading-sm font-light text-ink">You retain hiring authority</h2>
              <p className="max-w-2xl font-body text-body font-normal text-ink">
                Maximus sources, identifies, and screens candidates against the requirements you set. We hand you a
                shortlist ready for your decision — your team runs the final interviews, and your team makes the hire.
                This is recruitment support, not staffing: Maximus does not place candidates on its own payroll or
                supply workforce on your behalf.
              </p>
            </div>
          ) : (
            <div className={`flex flex-col gap-3 rounded-card p-8 sm:p-10 ${accent.tint}`}>
              <p className="max-w-2xl text-balance font-display text-subheading font-light text-ink">
                {service.outcome}
              </p>
            </div>
          )}

          <div className="flex flex-col gap-3 border-t border-sand pt-8">
            <span className="font-body text-caption font-normal uppercase tracking-[0.12em] text-bay-deep">
              Explore other capabilities
            </span>
            <div className="flex flex-wrap gap-x-8 gap-y-2">
              {otherServices.map((item) => (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className="font-body text-body-sm font-normal text-ink underline decoration-sand underline-offset-4 transition-opacity hover:opacity-70"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <ClosingCTA
        title={`Ready to talk about ${service.name.toLowerCase()}?`}
        subtitle="Tell us about your operations and where this capability would help."
      />
    </>
  );
}
