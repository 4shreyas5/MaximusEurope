import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { primaryNavKeys } from "@/lib/site-config";
import { getDictionary, localizePath, type Locale } from "@/lib/i18n";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileNav } from "./MobileNav";

export function Header({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  const nav = primaryNavKeys.map((key) => ({ label: t.nav[key], href: localizePath(lang, `/${key}`) }));

  return (
    <header className="sticky top-0 z-40 bg-ivory">
      <Container>
        <div className="flex h-16 items-center justify-between sm:h-[72px]">
          <Logo href={localizePath(lang, "/")} ariaLabel={t.common.homeAria} />

          <nav aria-label={t.common.primaryNavAria} className="hidden items-center gap-10 md:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-body text-body-sm font-normal text-ink transition-opacity hover:opacity-60"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3 md:gap-6">
            <LanguageSwitcher
              lang={lang}
              ariaLabel={t.common.languageAria}
              switchLabels={t.common.switchTo}
            />
            <div className="hidden md:block">
              <Button href={localizePath(lang, "/contact")} variant="primary">
                {t.common.contact}
              </Button>
            </div>
            <MobileNav
              lang={lang}
              nav={nav}
              contactHref={localizePath(lang, "/contact")}
              homeHref={localizePath(lang, "/")}
              labels={{
                open: t.common.openMenu,
                close: t.common.closeMenu,
                panel: t.common.siteNavigation,
                contact: t.common.contact,
                home: t.common.homeAria,
                language: t.common.languageAria,
                switchTo: t.common.switchTo,
              }}
            />
          </div>
        </div>
      </Container>
    </header>
  );
}
