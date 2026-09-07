import { LegalPlaceholder } from "@/components/layout/LegalPlaceholder";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: "How Maximus handles information submitted through this website.",
  path: "/privacy",
  noindex: true,
});

export default function PrivacyPage() {
  return (
    <LegalPlaceholder
      eyebrow="Legal"
      title="Privacy Policy"
      subtitle="How Maximus collects, uses, and protects information submitted through this website."
    />
  );
}
