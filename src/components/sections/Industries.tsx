import { Container } from "@/components/ui/Container";
import { getDictionary, type Locale } from "@/lib/i18n";

export function Industries({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  return (
    <section id="industries" className="scroll-mt-20 bg-pale-sand py-12 sm:py-16">
      <Container className="flex flex-col items-center gap-8">
        <span className="font-body text-caption font-normal uppercase tracking-[0.12em] text-bay-deep">
          {t.home.industriesLabel}
        </span>

        <ul className="flex flex-wrap justify-center gap-3">
          {t.industries.pills.map((industry) => (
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
