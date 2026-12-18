import { Hero } from "@/components/sections/Hero";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { StatementBand } from "@/components/sections/StatementBand";
import { WhyMaximus } from "@/components/sections/WhyMaximus";
import { HowWeWork } from "@/components/sections/HowWeWork";
import { Industries } from "@/components/sections/Industries";
import { PerformanceSection } from "@/components/sections/PerformanceSection";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { EditorialDivider } from "@/components/ui/EditorialDivider";
import { assertLocale, getDictionary } from "@/lib/i18n";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const lang = assertLocale((await params).lang);
  const t = getDictionary(lang).home;

  return (
    <>
      <Hero lang={lang} />
      <EditorialDivider className="mx-auto max-w-3xl px-6" />
      <ServicesSection lang={lang} />
      <StatementBand lines={t.statement.lines} subtitle={t.statement.subtitle} />
      <WhyMaximus lang={lang} />
      <HowWeWork lang={lang} />
      <Industries lang={lang} />
      <PerformanceSection lang={lang} />
      <ClosingCTA lang={lang} />
    </>
  );
}
