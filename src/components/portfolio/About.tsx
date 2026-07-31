import { useInView } from "@/hooks/useInView";
import { SectionHeader } from "./SectionHeader";

const interests = [
  "Beverage Processing",
  "Product Development",
  "Quality Assurance",
  "Food Safety",
  "HACCP Implementation",
];

export function About() {
  const [ref, inView] = useInView();

  return (
    <section id="about" ref={ref} className="mx-auto max-w-6xl px-6 py-24">
      <div className={inView ? "animate-fade-up" : "opacity-0"}>
        <SectionHeader
          eyebrow="The Journey"
          title="Detail-oriented, curious about every step of the food chain."
        />
      </div>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-5">
        {/* Text block */}
        <div
          className={`md:col-span-3 space-y-5 text-base leading-relaxed text-muted-foreground stagger-2 ${inView ? "animate-slide-right" : "opacity-0"}`}
        >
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

        {/* Interest chips card */}
        <div
          className={`md:col-span-2 stagger-3 ${inView ? "animate-fade-up" : "opacity-0"}`}
        >
          <div className="rounded-2xl border border-border bg-card p-6">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Areas of Interest
            </p>
            <ul className="mt-4 space-y-2">
              {interests.map((interest, i) => (
                <li
                  key={interest}
                  className={`flex items-center gap-2 text-sm text-foreground ${inView ? `animate-slide-right stagger-${i + 2}` : "opacity-0"}`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {interest}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
