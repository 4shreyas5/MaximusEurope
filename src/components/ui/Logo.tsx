import Link from "next/link";
import { SignatureMark } from "./SignatureMark";

export function Logo({
  className = "",
  onClick,
  href,
  ariaLabel,
}: {
  className?: string;
  onClick?: () => void;
  href: string;
  ariaLabel: string;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`inline-flex items-center gap-2.5 ${className}`}
      aria-label={ariaLabel}
    >
      <SignatureMark className="h-4 w-8 text-ink" />
      <span className="font-body text-body font-normal tracking-[0.08em] text-ink uppercase">
        Maximus
      </span>
    </Link>
  );
}
