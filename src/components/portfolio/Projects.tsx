import { useInView } from "@/hooks/useInView";
import { SectionHeader } from "./SectionHeader";
import { Leaf, Plane } from "lucide-react";

const projects = [
  {
    icon: Leaf,
    tag: "Ongoing · Product Development",
    title: "Layered Functional Nachos with Moringa & Beetroot",
    body: "Formulating a snack that pairs consumer acceptability with real nutritional lift. Made with a blend of maize, wheat and ragi flour. Beetroot was added to reduce the bitterness of moringa and improve taste and appearance. Working through recipe iterations, nutritional analysis, and sensory feedback to land on a version that people actually want to reach for.",
  },
  {
    icon: Plane,
    tag: "SIH 2026 · Team Lead",
    title: "Intelligent Pesticide Sprinkling System",
    body: "Led a drone-based precision spraying concept aimed at cutting pesticide waste and improving field-level efficiency. Presented the approach as part of the Smart India Hackathon 2026 selection round.",
  },
];

export function Projects() {
  const [ref, inView] = useInView();

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-24">
      <div className={inView ? "animate-fade-up" : "opacity-0"}>
        <SectionHeader
          eyebrow="Projects & Research"
          title="Work I've cared about, from lab bench to field."
        />
      </div>

      <div ref={ref} className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map(({ icon: Icon, ...p }, i) => (
          <article
            key={p.title}
            className={`group flex flex-col rounded-3xl border border-border bg-card p-8 transition-all duration-300 hover:border-accent hover:-translate-y-1.5 hover:shadow-xl stagger-${i + 1} ${inView ? "animate-fade-up" : "opacity-0"}`}
          >
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent/20 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
              <Icon className="h-5 w-5" />
            </div>
            <p className="mt-6 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              {p.tag}
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold leading-tight text-foreground">
              {p.title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
