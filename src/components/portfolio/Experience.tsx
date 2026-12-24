import { useInView } from "@/hooks/useInView";
import { SectionHeader } from "./SectionHeader";
import { Briefcase } from "lucide-react";

const items = [
  {
    period: "Jul 2026 – Oct 2026",
    role: "Food Technology Intern",
    org: "Mapro Foods Pvt Ltd",
    type: "Internship · On-site",
    location: "Shendurjane, Wai, Maharashtra",
    bullets: [
      "Falero & Jelly (15 Days): Studied production processes, machinery, packaging, and conducted on-line quality checks.",
      "Mazaana (15 Days): Studied chocolate processing and machinery; performed quality checks, packaging, and audit documentation.",
      "Bakery, Snackery & Jam Divisions: Studied production processes, machinery, and packaging, and performed on-line quality checks.",
      "QC Laboratory: Conducted sensory, acidity, KMS testing, and water quality analysis; performed on-line quality checks across multiple production departments.",
      "Maintained QC documentation with practical exposure to HACCP, GMP, food safety, and FSSAI requirements.",
    ],
  },
  {
    period: "Aug 2025 – Present · 1 yr",
    role: "Treasurer",
    org: "Alpha Cell · MIT School of Food Technology",
    type: "Full-time · On-site",
    location: "Pune District, Maharashtra, India",
    bullets: [
      "Managing financial records and budgets for Alpha Cell activities.",
      "Coordinating events and ensuring smooth financial operations.",
      "Building leadership, teamwork, and organizational skills through active participation.",
    ],
  },
  {
    period: "",
    role: "Captain",
    org: "MIT SoFT Girls Cricket Team",
    type: "",
    location: "",
    bullets: ["Led the team in practices and intercollegiate tournaments."],
  },
  {
    period: "",
    role: "NSS Volunteer",
    org: "MIT ADT University",
    type: "",
    location: "",
    bullets: ["Took part in community service and social awareness activities."],
  },
];

export function Experience() {
  const [ref, inView] = useInView();

  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-24">
      <div className={inView ? "animate-fade-up" : "opacity-0"}>
        <SectionHeader
          eyebrow="Experience"
          title="Roles that shaped my professional journey."
        />
      </div>

      <div ref={ref} className="relative border-l border-border pl-8">
        {items.map((it, i) => (
          <div
            key={it.role + it.org}
            className={`relative mb-10 last:mb-0 stagger-${i + 1} ${inView ? "animate-slide-right" : "opacity-0"}`}
          >
            {/* Timeline dot */}
            <span className="absolute -left-[37px] top-1.5 h-3 w-3 rounded-full border-2 border-background bg-accent transition-transform duration-300 hover:scale-125" />

            {/* Period */}
            {it.period && (
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                {it.period}
              </p>
            )}

            {/* Role */}
            <h3 className={`${it.period ? "mt-2" : ""} font-display text-xl font-semibold text-foreground`}>
              {it.role}
            </h3>

            {/* Org + type */}
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-sm text-primary">
                <Briefcase className="h-3.5 w-3.5" />
                {it.org}
              </span>
              {it.type && <span className="text-xs text-muted-foreground">· {it.type}</span>}
            </div>

            {/* Location */}
            {it.location && <p className="mt-0.5 text-xs text-muted-foreground">{it.location}</p>}

            {/* Bullet points */}
            <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
              {it.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
