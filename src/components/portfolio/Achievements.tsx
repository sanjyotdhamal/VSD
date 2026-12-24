import { useState } from "react";
import { useInView } from "@/hooks/useInView";
import { SectionHeader } from "./SectionHeader";
import { CertificateModal } from "./CertificateModal";
import { Award, Globe, Medal, Trophy } from "lucide-react";

const items = [
  {
    icon: Globe,
    year: "2026",
    title: "International Scholar · Unpad UISP 2026 · LPDP (EQUITY) Scholarship · Indonesia",
    subtitle: "SAFARI 2026 – Sustainable Agriculture, Food, Aquaculture & Resource Integration · Universitas Padjadjaran, Bandung",
    certificate: "/uisp_certificate.pdf",
  },
  {
    icon: Award,
    year: "",
    title: "Certificate of Excellence for Outstanding Attendance (Semester V)",
    subtitle: "",
    certificate: "",
  },
  {
    icon: Medal,
    year: "2025",
    title: "Silver Medal · VSM Cricket Tournament",
    subtitle: "",
    certificate: "",
  },
  {
    icon: Trophy,
    year: "2023",
    title: "Gold Medal · Intercollegiate Cricket Tournament",
    subtitle: "",
    certificate: "",
  },
  {
    icon: Award,
    year: "2019",
    title: "Rajyapuraskar Awardee · Scouts & Guides",
    subtitle: "",
    certificate: "",
  },
];

export function Achievements() {
  const [ref, inView] = useInView();
  const [modalSrc, setModalSrc] = useState<string | null>(null);
  const [modalTitle, setModalTitle] = useState("");

  return (
    <>
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className={inView ? "animate-fade-up" : "opacity-0"}>
          <SectionHeader
            eyebrow="Achievements"
            title="Wins on the ground and in the classroom."
          />
        </div>

        <div ref={ref} className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {items.map(({ icon: Icon, ...it }, i) => (
            <div
              key={it.title}
              className={`group flex items-start gap-4 rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-accent hover:-translate-y-1 hover:shadow-md stagger-${i + 1} ${inView ? "animate-fade-up" : "opacity-0"} ${i === 0 ? "md:col-span-3" : ""}`}
            >
              <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/20 text-primary transition-transform duration-300 group-hover:scale-110">
                <Icon className="h-5 w-5" />
              </div>
              <div className="flex flex-1 flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  {it.year && (
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                      {it.year}
                    </p>
                  )}
                  <h3 className={`${it.year ? "mt-1" : ""} text-sm font-medium leading-snug text-foreground`}>
                    {it.title}
                  </h3>
                  {it.subtitle && (
                    <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                      {it.subtitle}
                    </p>
                  )}
                </div>
                {it.certificate && (
                  <button
                    onClick={() => {
                      setModalSrc(it.certificate);
                      setModalTitle(it.title);
                    }}
                    className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-accent/50 bg-accent/10 px-3 py-1.5 text-xs font-medium text-primary transition-all duration-200 hover:bg-accent/20 hover:border-accent hover:scale-105 sm:self-auto"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-3.5 w-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                    View Certificate
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {modalSrc && (
        <CertificateModal
          src={modalSrc}
          title={modalTitle}
          onClose={() => setModalSrc(null)}
        />
      )}
    </>
  );
}
