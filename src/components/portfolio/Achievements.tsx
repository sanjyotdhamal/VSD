import { SectionHeader } from "./SectionHeader";
import { Award, Medal, Trophy } from "lucide-react";

const items = [
  {
    icon: Medal,
    year: "2025",
    title: "Silver Medal · VSM Cricket Tournament",
  },
  {
    icon: Trophy,
    year: "2023",
    title: "Gold Medal · Intercollegiate Cricket Tournament",
  },
  {
    icon: Award,
    year: "2019",
    title: "Rajyapuraskar Awardee · Scouts & Guides",
  },
];

export function Achievements() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeader
        eyebrow="Achievements"
        title="Wins on the ground and in the classroom."
      />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {items.map(({ icon: Icon, ...it }) => (
          <div
            key={it.title}
            className="flex items-start gap-4 rounded-2xl border border-border bg-card p-6"
          >
            <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/20 text-primary">
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                {it.year}
              </p>
              <h3 className="mt-1 text-sm font-medium leading-snug text-foreground">
                {it.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
