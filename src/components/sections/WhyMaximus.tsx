import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const pillars = [
  {
    number: "01",
    name: "People",
    description:
      "Every engagement is led by people who take the time to understand your business — not a rotating support queue.",
  },
  {
    number: "02",
    name: "Performance",
    description:
      "We operate against clear, agreed outcomes. Reporting is built around what actually moved, not activity for its own sake.",
  },
  {
    number: "03",
    name: "Possibilities",
    description:
      "As your needs change, the engagement adapts with you — new capacity or capability, without renegotiating from zero.",
  },
];

export function WhyMaximus() {
  return (
    <section id="why-maximus" className="scroll-mt-20 bg-bay-mist py-16 sm:py-20 lg:py-24">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow="Why Maximus"
          title="A partner built around your outcomes."
          subtitle="Outsourcing works when the partner behaves like part of your team. That is the standard we hold every engagement to."
          align="left"
        />

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-8">
          {pillars.map((pillar) => (
            <div key={pillar.name} className="flex flex-col gap-4">
              <span className="font-display text-heading font-light text-bay-deep">
                {pillar.number}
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
