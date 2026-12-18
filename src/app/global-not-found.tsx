import { StatusPage } from "@/components/layout/StatusPage";
import { defaultLocale } from "@/lib/i18n/config";
import { notFoundCopy } from "@/lib/i18n/status-copy";
import { serifDisplay, sansBody } from "./fonts";
import "./globals.css";

/**
 * 404 for every unmatched URL. Because the root layout sits under a dynamic
 * [lang] segment, Next.js renders this standalone page instead; StatusPage
 * picks the language from the URL (falling back to Dutch). No header/footer
 * here: they are server-rendered per language and the language is only known client-side.
 */
export default function GlobalNotFound() {
  return (
    <html lang={defaultLocale} className={`${serifDisplay.variable} ${sansBody.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-ivory text-ink">
        <main id="main-content" className="flex-1">
          <StatusPage copy={notFoundCopy} />
        </main>
      </body>
    </html>
  );
}
