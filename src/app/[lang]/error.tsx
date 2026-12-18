"use client";

import { StatusPage } from "@/components/layout/StatusPage";
import { errorCopy } from "@/lib/i18n/status-copy";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <StatusPage copy={errorCopy} onRetry={reset} />;
}
