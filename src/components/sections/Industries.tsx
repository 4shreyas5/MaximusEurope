import { Container } from "@/components/ui/Container";
import { industries } from "@/lib/site-config";

export function Industries() {
  return (
    <section id="industries" className="scroll-mt-20 bg-pale-sand py-12 sm:py-16">
      <Container className="flex flex-col items-center gap-8">
        <span className="font-body text-caption font-normal uppercase tracking-[0.12em] text-bay-deep">
          Working across industries
        </span>

        <ul className="flex flex-wrap justify-center gap-3">
          {industries.map((industry) => (
            <li
              key={industry}
              className="rounded-full border border-sand bg-surface px-5 py-2.5 font-body text-body-sm font-normal text-ink"
            >
              {industry}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
