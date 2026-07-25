import type { ReactNode } from "react";

export function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: ReactNode;
}) {
  return (
    <div className="mb-12 max-w-2xl">
      <span className="text-xs font-medium uppercase tracking-[0.2em] text-accent-foreground/70">
        — {eyebrow}
      </span>
      <h2 className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">{description}</p>
      )}
    </div>
  );
}
