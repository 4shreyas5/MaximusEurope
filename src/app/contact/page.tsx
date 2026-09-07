import { Container } from "@/components/ui/Container";
import { SignatureMark } from "@/components/ui/SignatureMark";
import { ContactForm } from "@/components/forms/ContactForm";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact",
  description: "Start a conversation with Maximus about sales outsourcing, BPO, customer operations, or recruitment.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="pt-16 pb-20 sm:pt-20 sm:pb-28">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-16">
          <div className="flex flex-col gap-6 lg:pt-4">
            <SignatureMark className="h-6 w-12 text-bay" />

            <span className="font-body text-caption font-normal uppercase tracking-[0.12em] text-bay-deep">
              Contact
            </span>

            <h1 className="text-balance font-display text-heading-sm font-light text-ink sm:text-heading">
              Start a conversation with Maximus.
            </h1>

            <p className="max-w-sm font-body text-body font-normal text-ink">
              Tell us about your operations and where you need support. A member of the team will respond directly.
            </p>

            <p className="max-w-sm font-body text-body-sm font-normal text-stone">
              There is no automated reply — a real message goes to a real person.
            </p>
          </div>

          <div className="rounded-card bg-surface p-8 sm:p-10">
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
