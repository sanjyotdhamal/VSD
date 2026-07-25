export function ProcessRibbon() {
  const steps = ["Sourcing", "Processing", "Quality", "Packaging", "Consumer"];
  return (
    <div className="border-y border-border bg-card/50">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-6 py-5 text-xs uppercase tracking-[0.25em] text-muted-foreground">
        {steps.map((s, i) => (
          <span key={s} className="flex items-center gap-6">
            <span>{s}</span>
            {i < steps.length - 1 && <span className="text-accent">→</span>}
          </span>
        ))}
      </div>
    </div>
  );
}
