import { PageIntro } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { engagementSteps } from "@/lib/site-config";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "How We Work",
  description:
    "The Maximus engagement process — from understanding your business to designing, executing, and improving the operation.",
  path: "/how-we-work",
});

export default function HowWeWorkPage() {
  return (
    <>
      <PageIntro
        eyebrow="How we work"
        title="A clear path from first conversation to live operation."
        subtitle="No engagement starts from a generic playbook. Each one is scoped, staffed, and reviewed against your business specifically."
      />

      <section className="pb-16 sm:pb-20 lg:pb-24">
        <Container>
          <div className="flex flex-col divide-y divide-border border-t border-border">
            {engagementSteps.map((step) => (
              <div
                key={step.number}
                className="flex flex-col gap-4 py-8 sm:flex-row sm:items-baseline sm:gap-10 sm:py-10"
              >
                <span className="font-display text-heading font-light text-ash sm:w-20">
                  {step.number}
                </span>
                <div className="flex flex-col gap-2 sm:max-w-xl">
                  <h2 className="font-display text-heading-sm font-light text-ink">{step.name}</h2>
                  <p className="font-body text-body font-normal text-stone">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ClosingCTA
        title="Ready to start with a conversation?"
        subtitle="The first step is simply understanding your business. Tell us where you are today."
      />
    </>
  );
}
