import { PageIntro } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { insightTopics } from "@/lib/site-config";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Insights",
  description: "Perspectives from Maximus on sales, outsourcing, customer operations, and talent.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Insights"
        title="Insights from Maximus."
        subtitle="Perspectives on sales, outsourcing, customer operations, and talent."
      />

      <section className="pb-16 sm:pb-20 lg:pb-24">
        <Container className="flex max-w-3xl flex-col gap-8">
          <div className="flex flex-col gap-3 rounded-card border border-sand bg-surface p-8 sm:p-10">
            <h2 className="font-display text-heading-sm font-light text-ink">
              This section is still being built.
            </h2>
            <p className="font-body text-body font-normal text-stone">
              We&rsquo;re building out a library of perspectives across the topics below. Check back once it&rsquo;s live.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <span className="font-body text-caption font-normal uppercase tracking-[0.12em] text-stone">
              Planned topics
            </span>
            <ul className="flex flex-wrap gap-3">
              {insightTopics.map((topic) => (
                <li
                  key={topic}
                  className="rounded-full border border-sand bg-pale-sand px-5 py-2.5 font-body text-body-sm font-normal text-ink"
                >
                  {topic}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <ClosingCTA
        title="Have a topic you'd want covered?"
        subtitle="Tell us what would be useful to read, or talk to us directly about your operation."
      />
    </>
  );
}
