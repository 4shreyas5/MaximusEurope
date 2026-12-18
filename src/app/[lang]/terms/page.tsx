import { LegalPlaceholder } from "@/components/layout/LegalPlaceholder";
import { buildMetadata } from "@/lib/seo";
import { assertLocale, getDictionary } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/terms">) {
  const lang = assertLocale((await params).lang);
  const t = getDictionary(lang).legal.terms;
  return buildMetadata({ lang, title: t.title, description: t.description, path: "/terms", noindex: true });
}

export default async function TermsPage({ params }: PageProps<"/[lang]/terms">) {
  const lang = assertLocale((await params).lang);
  const t = getDictionary(lang).legal.terms;

  return <LegalPlaceholder lang={lang} title={t.title} subtitle={t.subtitle} />;
}
