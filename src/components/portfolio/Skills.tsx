import { useInView } from "@/hooks/useInView";
import { SectionHeader } from "./SectionHeader";
import { Beaker, FlaskConical, MonitorSmartphone, Users } from "lucide-react";

const groups = [
  {
    icon: FlaskConical,
    title: "Technical & Processing",
    skills: [
      "HACCP",
      "FSSC 22000",
      "GMP / GHP",
      "QA / QC",
      "CCP Monitoring",
      "Food Processing (Jams, Confectionery & Bakery)",
      "Food Packaging",
      "Flavours and Ingredients",
    ],
  },
  {
    icon: Beaker,
    title: "Laboratory & R&D",
    skills: [
      "Microbiological Analysis",
      "Food Quality Testing",
      "Sensory Evaluation",
      "R&D Product Testing",
      "Process Documentation",
    ],
  },
  {
    icon: Users,
    title: "Soft Skills",
    skills: ["Communication", "Teamwork", "Problem Solving", "Workplace Ethics"],
  },
  {
    icon: MonitorSmartphone,
    title: "Computer & Regulatory",
    skills: [
      "FSSAI Regulatory Operations",
      "Supply Chain Management",
      "Procurement",
      "MS Office",
      "Canva",
      "Internet Research",
    ],
  },
];

const staggerClasses = ["stagger-1", "stagger-2", "stagger-3", "stagger-4"];

export function Skills() {
  const [ref, inView] = useInView();

  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-24">
      <div className={inView ? "animate-fade-up" : "opacity-0"}>
        <SectionHeader
          eyebrow="Toolkit"
          title="Skills across the lab bench and the production floor."
        />
      </div>

      <div ref={ref} className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {groups.map(({ icon: Icon, title, skills }, i) => (
          <div
            key={title}
            className={`group rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-accent hover:-translate-y-1 hover:shadow-lg ${staggerClasses[i] ?? ""} ${inView ? "animate-scale-in" : "opacity-0"}`}
          >
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/20 text-primary transition-transform duration-300 group-hover:scale-110">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold text-foreground">{title}</h3>
            <ul className="mt-3 space-y-1.5">
              {skills.map((s) => (
                <li key={s} className="text-sm text-muted-foreground">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
