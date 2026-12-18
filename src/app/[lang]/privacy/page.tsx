import { LegalPlaceholder } from "@/components/layout/LegalPlaceholder";
import { buildMetadata } from "@/lib/seo";
import { assertLocale, getDictionary } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">) {
  const lang = assertLocale((await params).lang);
  const t = getDictionary(lang).legal.privacy;
  return buildMetadata({ lang, title: t.title, description: t.description, path: "/privacy", noindex: true });
}

export default async function PrivacyPage({ params }: PageProps<"/[lang]/privacy">) {
  const lang = assertLocale((await params).lang);
  const t = getDictionary(lang).legal.privacy;

  return <LegalPlaceholder lang={lang} title={t.title} subtitle={t.subtitle} />;
}
