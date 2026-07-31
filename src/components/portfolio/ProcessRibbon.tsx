export function ProcessRibbon() {
  const steps = ["Sourcing", "Processing", "Quality", "Packaging", "Consumer"];

  // Duplicate list so marquee loops seamlessly
  const doubled = [...steps, ...steps];

  return (
    <div className="border-y border-border bg-card/50 overflow-hidden">
      <div className="flex w-full">
        <div className="flex shrink-0 animate-marquee">
          {doubled.map((s, i) => (
            <span key={i} className="flex items-center gap-6 px-6 py-5 text-xs uppercase tracking-[0.25em] text-muted-foreground whitespace-nowrap">
              <span>{s}</span>
              <span className="text-accent">→</span>
            </span>
          ))}
        </div>
        {/* Second copy for seamless loop */}
        <div className="flex shrink-0 animate-marquee" aria-hidden>
          {doubled.map((s, i) => (
            <span key={i} className="flex items-center gap-6 px-6 py-5 text-xs uppercase tracking-[0.25em] text-muted-foreground whitespace-nowrap">
              <span>{s}</span>
              <span className="text-accent">→</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
