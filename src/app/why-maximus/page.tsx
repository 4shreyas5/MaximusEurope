import { PageIntro } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { whyReasons } from "@/lib/site-config";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Why Maximus",
  description:
    "Qualitative reasons businesses choose Maximus as an outsourcing and recruitment partner — people, process, and accountability.",
  path: "/why-maximus",
});

export default function WhyMaximusPage() {
  return (
    <>
      <PageIntro
        eyebrow="Why Maximus"
        title="A partner built around your outcomes."
        subtitle="Outsourcing only works when the partner behaves like part of your team. These are the standards every Maximus engagement is held to."
      />

      <section className="bg-bay-mist py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2">
            {whyReasons.map((reason) => (
              <div key={reason.name} className="flex flex-col gap-3">
                <span className="h-1 w-8 rounded-full bg-bay" aria-hidden="true" />
                <h2 className="font-display text-subheading font-light text-ink">{reason.name}</h2>
                <p className="font-body text-body font-normal text-ink">{reason.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ClosingCTA
        title="Curious whether this fits how you work?"
        subtitle="Tell us about your operation and we'll walk through what a Maximus engagement would look like."
      />
    </>
  );
}
