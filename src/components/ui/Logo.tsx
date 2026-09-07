import Link from "next/link";
import { SignatureMark } from "./SignatureMark";

export function Logo({
  className = "",
  onClick,
}: {
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className={`inline-flex items-center gap-2.5 ${className}`}
      aria-label="MAXIMUS — home"
    >
      <SignatureMark className="h-4 w-8 text-ink" />
      <span className="font-body text-body font-normal tracking-[0.08em] text-ink uppercase">
        Maximus
      </span>
    </Link>
  );
}
