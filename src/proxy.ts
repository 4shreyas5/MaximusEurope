import { NextResponse, type NextRequest } from "next/server";
import {
  LOCALE_COOKIE,
  defaultLocale,
  hasLocale,
  localizePath,
  routeKeyFromSlug,
  routeSlugs,
  type Locale,
} from "@/lib/i18n/config";

/**
 * Language routing.
 *  - Unprefixed URLs (e.g. "/", "/services") redirect to the visitor's saved
 *    language (cookie set by the switcher) or to Dutch, the default.
 *  - Prefixed URLs are served as-is. Localized slugs (e.g. /nl/diensten) are
 *    rewritten to the internal route folders; slugs that belong to the other
 *    language are redirected to the canonical one, so no duplicate URLs exist.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const segments = pathname.split("/").filter(Boolean);
  const first = segments[0];

  if (hasLocale(first)) {
    const lang: Locale = first;
    const slug = segments[1];
    const key = slug ? routeKeyFromSlug(slug) : undefined;

    if (slug && key) {
      const canonical = routeSlugs[lang][key];
      if (slug !== canonical) {
        const url = request.nextUrl.clone();
        url.pathname = `/${[lang, canonical, ...segments.slice(2)].join("/")}`;
        return NextResponse.redirect(url, 308);
      }
      if (routeSlugs.en[key] !== canonical) {
        const url = request.nextUrl.clone();
        url.pathname = `/${[lang, routeSlugs.en[key], ...segments.slice(2)].join("/")}`;
        return NextResponse.rewrite(url);
      }
    }
    return NextResponse.next();
  }

  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  const lang: Locale = hasLocale(saved) ? saved : defaultLocale;
  const url = request.nextUrl.clone();
  url.pathname = localizePath(lang, pathname);
  return NextResponse.redirect(url);
}

export const config = {
  // Skip Next internals, API routes and anything with a file extension
  // (sitemap.xml, robots.txt, icon.svg, images, ...).
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
