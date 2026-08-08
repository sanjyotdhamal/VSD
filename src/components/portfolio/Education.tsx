import { useInView } from "@/hooks/useInView";
import { SectionHeader } from "./SectionHeader";

const items = [
  {
    year: "2023 — 2027",
    degree: "Bachelor of Technology, Food Technology",
    school: "School of Food Technology, MIT ADT University, Pune",
    detail: "CGPA 8.66 · Expected graduation 2027",
  },
  {
    year: "2021 — 2022",
    degree: "HSC (Class XII)",
    school: "Kendriya Vidyalaya, Army Area, Pune",
    detail: "60.8%",
  },
  {
    year: "2019 — 2020",
    degree: "SSC (Class X)",
    school: "Kendriya Vidyalaya, Army Area, Pune",
    detail: "70.6%",
  },
];

const staggerClasses = ["stagger-1", "stagger-2", "stagger-3", "stagger-4"];

export function Education() {
  const [ref, inView] = useInView();

  return (
    <section id="education" className="mx-auto max-w-6xl px-6 py-24">
      <div className={inView ? "animate-fade-up" : "opacity-0"}>
        <SectionHeader eyebrow="Education" title="Foundations built one course at a time." />
      </div>

      <div ref={ref} className="relative border-l border-border pl-8">
        {items.map((it, i) => (
          <div
            key={it.degree}
            className={`relative mb-10 last:mb-0 ${staggerClasses[i] ?? ""} ${inView ? "animate-slide-right" : "opacity-0"}`}
          >
            <span className="absolute -left-[37px] top-1.5 h-3 w-3 rounded-full border-2 border-background bg-accent transition-transform duration-300 hover:scale-125" />
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              {it.year}
            </p>
            <h3 className="mt-2 font-display text-xl font-semibold text-foreground">
              {it.degree}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">{it.school}</p>
            <p className="mt-1 text-sm text-primary">{it.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
