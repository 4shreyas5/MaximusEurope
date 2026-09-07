import { PageIntro } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { careerValues } from "@/lib/site-config";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Careers",
  description: "What Maximus looks for in the people who run its engagements, and how to get in touch.",
  path: "/careers",
});

export default function CareersPage() {
  return (
    <>
      <PageIntro
        eyebrow="Careers"
        title="Build your career with Maximus."
        subtitle="Maximus runs client operations that carry real accountability. The people who do that work well tend to share a few qualities."
      />

      <section className="pb-16 sm:pb-20 lg:pb-24">
        <Container>
          <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-3">
            {careerValues.map((value) => (
              <div key={value.name} className="flex flex-col gap-3 border-t border-border pt-6">
                <h2 className="font-display text-subheading font-light text-ink">{value.name}</h2>
                <p className="font-body text-body font-normal text-stone">{value.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ClosingCTA
        title="Interested in working with Maximus?"
        subtitle="We don't currently have an open positions board — tell us about yourself and where you'd want to contribute, and we'll follow up directly."
        ctaLabel="Get in touch"
      />
    </>
  );
}
