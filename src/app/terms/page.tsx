import { LegalPlaceholder } from "@/components/layout/LegalPlaceholder";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms of Service",
  description: "The terms governing use of this website.",
  path: "/terms",
  noindex: true,
});

export default function TermsPage() {
  return (
    <LegalPlaceholder
      eyebrow="Legal"
      title="Terms of Service"
      subtitle="The terms governing use of this website."
    />
  );
}
