import { SectionHeader } from "./SectionHeader";

const interests = [
  "Beverage Processing",
  "Product Development",
  "Quality Assurance",
  "Food Safety",
  "HACCP Implementation",
];

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeader
        eyebrow="The Journey"
        title="Detail-oriented, curious about every step of the food chain."
      />
      <div className="grid grid-cols-1 gap-10 md:grid-cols-5">
        <div className="md:col-span-3 space-y-5 text-base leading-relaxed text-muted-foreground">
          <p>
            I'm a Food Technology student at MIT ADT University, Pune, with a keen interest in
            what happens between a raw ingredient and the moment a consumer opens the pack.
            Processing decisions, safety checks, quality gates — the invisible work that makes
            food trustworthy.
          </p>
          <p>
            I'm currently seeking an internship where I can apply what I've learned in food
            processing, quality control, and food safety, and grow alongside a team that takes
            craft and hygiene seriously.
          </p>
        </div>
        <div className="md:col-span-2">
          <div className="rounded-2xl border border-border bg-card p-6">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Areas of Interest
            </p>
            <ul className="mt-4 space-y-2">
              {interests.map((i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-foreground">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {i}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
