import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { services, primaryNav } from "@/lib/site-config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-sand bg-surface">
      <Container className="flex flex-col gap-12 py-12 sm:py-16">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          <div className="col-span-2 flex flex-col gap-4 sm:col-span-1">
            <Logo />
            <p className="max-w-[220px] font-body text-body-sm font-normal text-stone">
              People. Performance. Possibilities.
            </p>
          </div>

          <nav aria-label="Services" className="flex flex-col gap-3">
            <span className="font-body text-caption font-normal uppercase tracking-[0.12em] text-stone">
              Services
            </span>
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="font-body text-body-sm font-normal text-ink transition-opacity hover:opacity-60"
              >
                {service.name}
              </Link>
            ))}
          </nav>

          <nav aria-label="Company" className="flex flex-col gap-3">
            <span className="font-body text-caption font-normal uppercase tracking-[0.12em] text-stone">
              Company
            </span>
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-body text-body-sm font-normal text-ink transition-opacity hover:opacity-60"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/how-we-work"
              className="font-body text-body-sm font-normal text-ink transition-opacity hover:opacity-60"
            >
              How We Work
            </Link>
            <Link
              href="/careers"
              className="font-body text-body-sm font-normal text-ink transition-opacity hover:opacity-60"
            >
              Careers
            </Link>
          </nav>

          <nav aria-label="Get in touch" className="flex flex-col gap-3">
            <span className="font-body text-caption font-normal uppercase tracking-[0.12em] text-stone">
              Get in touch
            </span>
            <Link
              href="/contact"
              className="font-body text-body-sm font-normal text-ink transition-opacity hover:opacity-60"
            >
              Contact
            </Link>
            <Link
              href="/insights"
              className="font-body text-body-sm font-normal text-ink transition-opacity hover:opacity-60"
            >
              Insights
            </Link>
          </nav>
        </div>

        <div className="flex flex-col-reverse items-start gap-4 border-t border-sand pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-body text-caption font-normal text-stone">
            © {year} MAXIMUS. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="font-body text-caption font-normal text-stone transition-opacity hover:opacity-70"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="font-body text-caption font-normal text-stone transition-opacity hover:opacity-70"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
