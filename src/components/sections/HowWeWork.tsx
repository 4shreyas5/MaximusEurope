import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { engagementSteps } from "@/lib/site-config";

export function HowWeWork() {
  return (
    <section id="how-we-work" className="scroll-mt-20 py-16 sm:py-20 lg:py-24">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow="How we work"
          title="A process built for accountability."
          subtitle="No engagement starts with a generic playbook. Each one is scoped, staffed, and reviewed against your business."
        />

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {engagementSteps.map((step) => (
            <div key={step.number} className="flex flex-col gap-4">
              <span className="font-display text-heading font-light text-stone">
                {step.number}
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
