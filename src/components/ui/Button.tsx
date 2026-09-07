import Link from "next/link";
import { ReactNode } from "react";

type BaseProps = {
  children: ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
};

type ButtonAsLink = BaseProps & {
  href: string;
  onClick?: () => void;
};

type ButtonAsButton = BaseProps & {
  href?: never;
  onClick?: () => void;
  type?: "button" | "submit";
};

type ButtonProps = ButtonAsLink | ButtonAsButton;

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-[18px] py-[10px] font-body text-body-sm font-normal transition-colors duration-200";

const variants = {
  // Bay Green itself is too light to carry Warm White text at AA contrast, so
  // the filled CTA uses Deep Bay as its base — Bay Green appears elsewhere
  // (numerals, linework, tints) where it isn't required to carry small text.
  primary: "bg-bay-deep text-surface hover:brightness-90",
  ghost: "bg-transparent text-ink border border-sand hover:border-ink",
};

export function Button(props: ButtonProps) {
  const { children, variant = "primary", className = "" } = props;
  const classes = `${base} ${variants[variant]} ${className}`;

  if ("href" in props && props.href) {
    return (
      <Link href={props.href} onClick={props.onClick} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={("type" in props && props.type) || "button"}
      onClick={"onClick" in props ? props.onClick : undefined}
      className={classes}
    >
      {children}
    </button>
  );
}
