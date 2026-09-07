import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { primaryNav } from "@/lib/site-config";
import { MobileNav } from "./MobileNav";

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-cream">
      <Container>
        <div className="flex h-16 items-center justify-between sm:h-[72px]">
          <Logo />

          <nav aria-label="Primary" className="hidden items-center gap-10 md:flex">
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-body text-body-sm font-normal text-ink transition-opacity hover:opacity-60"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <Button href="/contact" variant="primary">
              Contact
            </Button>
          </div>

          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
