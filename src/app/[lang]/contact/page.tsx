import { Container } from "@/components/ui/Container";
import { SignatureMark } from "@/components/ui/SignatureMark";
import { ContactForm } from "@/components/forms/ContactForm";
import { buildMetadata } from "@/lib/seo";
import { assertLocale, getDictionary } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">) {
  const lang = assertLocale((await params).lang);
  const t = getDictionary(lang).contact;
  return buildMetadata({ lang, title: t.metaTitle, description: t.metaDescription, path: "/contact" });
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const lang = assertLocale((await params).lang);
  const t = getDictionary(lang).contact;

  return (
    <section className="pt-16 pb-20 sm:pt-20 sm:pb-28">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-16">
          <div className="flex flex-col gap-6 lg:pt-4">
            <SignatureMark className="h-6 w-12 text-bay" />

            <span className="font-body text-caption font-normal uppercase tracking-[0.12em] text-bay-deep">
              {t.eyebrow}
            </span>

            <h1 className="text-balance font-display text-heading-sm font-light text-ink sm:text-heading">
              {t.title}
            </h1>

            <p className="max-w-sm font-body text-body font-normal text-ink">{t.body}</p>

            <p className="max-w-sm font-body text-body-sm font-normal text-stone">{t.note}</p>
          </div>

          <div className="rounded-card bg-surface p-8 sm:p-10">
            <ContactForm copy={t.form} />
          </div>
        </div>
      </Container>
    </section>
  );
}
