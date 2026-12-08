
interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      className={`mb-12 ${
        align === "center" ? "text-center" : "text-left"
      }`}
    >
      {eyebrow && (
        <span className="mb-3 block text-[11px] font-medium uppercase tracking-[0.16em] text-primary">
          {eyebrow}
        </span>
      )}

      <h2 className="text-lg font-bold tracking-[-0.05em] text-foreground sm:text-3xl md:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 max-w-2xl text-xs leading-7 text-muted md:text-sm">
          {description}
        </p>
      )}
    </div>
  );
}
