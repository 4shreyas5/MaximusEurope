import { PageIntro } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { industryDetails } from "@/lib/site-config";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Industries",
  description:
    "The kinds of businesses Maximus is built to work with — sector by sector, without assuming a fixed template.",
  path: "/industries",
});

const tints = ["bg-bay-mist", "bg-pale-sand", "bg-coastal/15"];

export default function IndustriesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Industries"
        title="Built to work across sectors."
        subtitle="Every engagement is shaped by your operating model rather than a fixed industry template. These are the kinds of businesses that tend to be the best fit."
      />

      <section className="pb-16 sm:pb-20 lg:pb-24">
        <Container>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industryDetails.map((industry, index) => (
              <div
                key={industry.name}
                className={`flex flex-col gap-3 rounded-card p-6 ${tints[index % tints.length]}`}
              >
                <h2 className="font-display text-subheading font-light text-ink">{industry.name}</h2>
                <p className="font-body text-body-sm font-normal text-ink">{industry.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ClosingCTA
        title="Don't see your sector listed?"
        subtitle="Our engagements are built around your operating model, not a fixed industry list — tell us about your business."
      />
    </>
  );
}
