import Link from "next/link";
import { PageIntro } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { StatementBand } from "@/components/sections/StatementBand";
import { services } from "@/lib/site-config";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About",
  description:
    "MAXIMUS is an international business-services and consultancy company helping organizations run sales, operations, customer support, and hiring.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About"
        title="An international partner for business operations."
        subtitle="Maximus works alongside businesses that need serious operational capacity — in sales, business process, customer support, or hiring — without carrying the full cost of building it in-house."
      />

      <section className="pb-16 sm:pb-20">
        <Container className="flex max-w-3xl flex-col gap-16">
          <div className="flex flex-col gap-4">
            <h2 className="font-display text-heading-sm font-light text-ink">What we do</h2>
            <p className="font-body text-body font-normal text-stone">
              Maximus operates across four capabilities — Sales BPO, BPO Solutions, Call Center Services, and
              Recruitment &amp; HR Consultancy. Some clients engage one of these; others combine several as their
              operation grows. In every case, the work is structured around how the client&rsquo;s business already
              runs, rather than fitted to a fixed service package.
            </p>
            <Link
              href="/services"
              className="inline-flex w-fit items-center gap-2 font-body text-body-sm font-normal text-ink underline decoration-border underline-offset-4 transition-opacity hover:opacity-70"
            >
              See all services <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="font-display text-heading-sm font-light text-ink">The problems we solve</h2>
            <p className="font-body text-body font-normal text-stone">
              Growing organizations tend to hit the same operational limits: sales capacity that can&rsquo;t keep
              pace with demand, back-office processes that consume time better spent elsewhere, customer support
              that struggles under volume, or open roles that stay open too long. Maximus exists to take on that
              operational load directly, so internal teams can stay focused on the parts of the business only they
              can run.
            </p>
          </div>
        </Container>
      </section>

      <StatementBand
        lines={["Operational load,", "carried directly."]}
        subtitle="That is the role Maximus is built to play."
      />

      <section className="pt-16 pb-16 sm:pt-20 sm:pb-20">
        <Container className="flex max-w-3xl flex-col gap-16">
          <div className="flex flex-col gap-4">
            <h2 className="font-display text-heading-sm font-light text-ink">Our approach</h2>
            <p className="font-body text-body font-normal text-stone">
              Every engagement is built around people, performance, and possibilities: people who take
              ownership of the work, performance that is measured against agreed outcomes rather than activity, and
              an engagement structure that can change shape as the client&rsquo;s needs do. That approach is
              explained in more detail on the {" "}
              <Link
                href="/why-maximus"
                className="text-ink underline decoration-border underline-offset-4 transition-opacity hover:opacity-70"
              >
                Why Maximus
              </Link>{" "}
              page.
            </p>
          </div>

          <div className="flex flex-col gap-4 border-t border-border pt-8">
            <h2 className="font-display text-heading-sm font-light text-ink">Recruitment, done correctly</h2>
            <p className="font-body text-body font-normal text-stone">
              Where recruitment is involved, Maximus sources, identifies, and screens candidates — the client
              interviews and makes the final hiring decision. It is recruitment support, not a staffing or
              manpower-supply arrangement.
            </p>
          </div>
        </Container>
      </section>

      <ClosingCTA
        title="Ready to find out where we could help?"
        subtitle={`Tell us about your operations across any of our ${services.length} capabilities.`}
      />
    </>
  );
}
