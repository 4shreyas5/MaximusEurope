type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  as?: "h1" | "h2" | "h3";
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  as: Tag = "h2",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <div className={`flex flex-col gap-4 ${alignment}`}>
      {eyebrow ? (
        <span className="font-body text-caption font-normal uppercase tracking-[0.12em] text-bay-deep">
          {eyebrow}
        </span>
      ) : null}
      <Tag className="max-w-2xl text-balance font-display text-heading-sm font-light text-ink sm:text-heading">
        {title}
      </Tag>
      {subtitle ? (
        <p className="max-w-xl text-balance font-body text-body font-normal text-ink">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
