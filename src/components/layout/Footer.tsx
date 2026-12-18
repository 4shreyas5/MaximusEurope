import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { services, primaryNavKeys } from "@/lib/site-config";
import { getDictionary, localizePath, type Locale } from "@/lib/i18n";

const linkClass = "font-body text-body-sm font-normal text-ink transition-opacity hover:opacity-60";
const headingClass = "font-body text-caption font-normal uppercase tracking-[0.12em] text-stone";
const legalClass = "font-body text-caption font-normal text-stone transition-opacity hover:opacity-70";

export function Footer({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  const year = new Date().getFullYear();
  const companyKeys = [...primaryNavKeys, "how-we-work", "careers"] as const;

  return (
    <footer className="border-t border-sand bg-surface">
      <Container className="flex flex-col gap-12 py-12 sm:py-16">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          <div className="col-span-2 flex flex-col gap-4 sm:col-span-1">
            <Logo href={localizePath(lang, "/")} ariaLabel={t.common.homeAria} />
            <p className="max-w-[220px] font-body text-body-sm font-normal text-stone">{t.footer.motto}</p>
          </div>

          <nav aria-label={t.footer.services} className="flex flex-col gap-3">
            <span className={headingClass}>{t.footer.services}</span>
            {services.map((service) => (
              <Link key={service.slug} href={localizePath(lang, `/services/${service.slug}`)} className={linkClass}>
                {t.services.items[service.slug].name}
              </Link>
            ))}
          </nav>

          <nav aria-label={t.footer.company} className="flex flex-col gap-3">
            <span className={headingClass}>{t.footer.company}</span>
            {companyKeys.map((key) => (
              <Link key={key} href={localizePath(lang, `/${key}`)} className={linkClass}>
                {t.nav[key]}
              </Link>
            ))}
          </nav>

          <nav aria-label={t.footer.getInTouch} className="flex flex-col gap-3">
            <span className={headingClass}>{t.footer.getInTouch}</span>
            <Link href={localizePath(lang, "/contact")} className={linkClass}>
              {t.nav.contact}
            </Link>
            <Link href={localizePath(lang, "/insights")} className={linkClass}>
              {t.nav.insights}
            </Link>
          </nav>
        </div>

        <div className="flex flex-col-reverse items-start gap-4 border-t border-sand pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-body text-caption font-normal text-stone">
            © {year} MAXIMUS. {t.footer.rights}
          </p>
          <div className="flex items-center gap-6">
            <Link href={localizePath(lang, "/privacy")} className={legalClass}>
              {t.footer.privacy}
            </Link>
            <Link href={localizePath(lang, "/terms")} className={legalClass}>
              {t.footer.terms}
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
