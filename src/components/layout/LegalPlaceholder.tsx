import { PageIntro } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";

export function LegalPlaceholder({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <>
      <PageIntro eyebrow={eyebrow} title={title} subtitle={subtitle} />

      <section className="pb-20 sm:pb-28">
        <Container className="max-w-3xl">
          <div className="flex flex-col gap-3 rounded-card border border-sand bg-surface p-8 sm:p-10">
            <h2 className="font-display text-heading-sm font-light text-ink">
              This page is a placeholder.
            </h2>
            <p className="font-body text-body font-normal text-stone">
              The full text of this policy is pending legal review and will be published here before
              the site handles live client data or personal information. If you have a question in the
              meantime, please get in touch directly.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
