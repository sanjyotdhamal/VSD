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
      "Introduction to HACCP",
    ],
  },
  {
    provider: "NPTEL",
    items: ["Dairy and Food Process & Product Technology", "Food Packaging Technology"],
  },
  {
    provider: "Coursera",
    items: [
      "Food and Beverage Management",
      "Understanding Food Regulations and Food Labelling",
      "International Supply Chains and Logistics",
      "Introduction to Sensory Science",
      "Wine Tasting: Sensory Techniques",
      "Plant Based Diets",
      "Introduction to Artificial Intelligence",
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

export function Certifications() {
  return (
    <section id="certifications" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeader
        eyebrow="Trainings & Certifications"
        title="Learning that goes beyond the syllabus."
      />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {groups.map((g) => (
          <div key={g.provider} className="rounded-2xl border border-border bg-card p-6">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-display text-lg font-semibold text-foreground">
                {g.provider}
              </h3>
              {g.subtitle && (
                <span className="text-xs text-muted-foreground">{g.subtitle}</span>
              )}
            </div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {g.items.map((i) => (
                <li
                  key={i}
                  className="rounded-full border border-border bg-background px-3 py-1 text-xs text-foreground"
                >
                  {i}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
