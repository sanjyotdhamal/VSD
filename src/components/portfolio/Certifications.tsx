import { useInView } from "@/hooks/useInView";
import { SectionHeader } from "./SectionHeader";

const groups = [
  {
    provider: "SoFT × FICSI",
    subtitle: "5-day · 40 hrs offline training",
    items: [
      "Fundamentals of Internal Audit — Food Industry",
      "Introduction to FSSC 22000",
      "FSSAI Labelling & Display Guidelines",
      "Food Traceability & Mock Recall",
      "Fundamentals of HACCP Implementation",
    ],
  },
  {
    provider: "NPTEL",
    items: ["Dairy and Food Process & Product Technology", "Food Packaging Technology"],
  },
  {
    provider: "Coursera",
    items: [
      "Food and Beverage Management (Università Bocconi)",
      "Understanding Food Regulations and Food Labelling (University of Illinois)",
      "International Supply Chains and Logistics (University of Colorado Boulder)",
      "Introduction to Sensory Science (University of California, Davis)",
      "Wine Tasting: Sensory Techniques (University of California, Davis)",
      "Plant Based Diets",
      "Introduction to Artificial Intelligence (IBM)",
      "Generative AI: Prompt Engineering Basics (IBM)",
      "Generative AI: Introduction and Applications (IBM)",
      "Cyber Security: Application of AI (Macquarie University)",
    ],
  },
  {
    provider: "SoFT Workshops",
    items: [
      "Fats and Oils Processing",
      "Smart Food Fortification (Technical Walkthrough)",
      "DPR Preparation and Registration",
    ],
  },
];

const staggerClasses = ["stagger-1", "stagger-2", "stagger-3", "stagger-4"];

export function Certifications() {
  const [ref, inView] = useInView();

  return (
    <section id="certifications" className="mx-auto max-w-6xl px-6 py-24">
      <div className={inView ? "animate-fade-up" : "opacity-0"}>
        <SectionHeader
          eyebrow="Trainings & Certifications"
          title="Learning that goes beyond the syllabus."
        />
      </div>

      <div ref={ref} className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {groups.map((g, i) => (
          <div
            key={g.provider}
            className={`group rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-accent hover:-translate-y-0.5 hover:shadow-md ${staggerClasses[i] ?? ""} ${inView ? "animate-scale-in" : "opacity-0"}`}
          >
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-display text-lg font-semibold text-foreground">
                {g.provider}
              </h3>
              {g.subtitle && (
                <span className="text-xs text-muted-foreground">{g.subtitle}</span>
              )}
            </div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {g.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-border bg-background px-3 py-1 text-xs text-foreground transition-colors hover:border-accent hover:bg-accent/10"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
