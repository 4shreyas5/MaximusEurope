import { Hero } from "@/components/sections/Hero";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { StatementBand } from "@/components/sections/StatementBand";
import { WhyMaximus } from "@/components/sections/WhyMaximus";
import { HowWeWork } from "@/components/sections/HowWeWork";
import { Industries } from "@/components/sections/Industries";
import { PerformanceSection } from "@/components/sections/PerformanceSection";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { EditorialDivider } from "@/components/ui/EditorialDivider";

export default function Home() {
  return (
    <>
      <Hero />
      <EditorialDivider className="mx-auto max-w-3xl px-6" />
      <ServicesSection />
      <StatementBand
        lines={["People.", "Performance.", "Possibilities."]}
        subtitle="The three commitments behind every Maximus engagement."
      />
      <WhyMaximus />
      <HowWeWork />
      <Industries />
      <PerformanceSection />
      <ClosingCTA />
    </>
  );
}
