import { useState } from "react";
import heroImg from "@/assets/photo.png";
import { ArrowRight, MapPin, FileText, X, Download } from "lucide-react";

export function Hero() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <>
      {/* ── PDF Resume Modal ── */}
      {resumeOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center animate-fade-in"
          onClick={() => setResumeOpen(false)}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

          {/* Modal Panel */}
          <div
            className="relative z-10 flex flex-col w-[95vw] max-w-4xl h-[90vh] rounded-2xl overflow-hidden border border-border shadow-2xl bg-card animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-card shrink-0">
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                <span className="font-display font-semibold text-base text-foreground">
                  Curriculum Vitae
                </span>
              </div>
              <div className="flex items-center gap-2">
                {/* Download button */}
                <a
                  href="/Resume.pdf"                  //resume pdf name 
                  download="Vaishnavi_Dhamal_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-secondary"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </a>
                {/* Close button */}
                <button
                  onClick={() => setResumeOpen(false)}
                  className="flex items-center justify-center rounded-lg border border-border bg-background p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground cursor-pointer"
                  aria-label="Close resume"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* PDF iframe */}
            <iframe
              src="/Resume.pdf"
              title="Vaishnavi Dhamal Resume"
              className="flex-1 w-full border-none bg-muted"
            />
          </div>
        </div>
      )}

      {/* ── Hero Section ── */}
      <section id="home" className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 md:grid-cols-2">
          <div className="-translate-y-9">
            {/* Badge */}
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs text-muted-foreground shadow-sm animate-fade-up stagger-1">
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-blink" />
              Interning at Mapro Foods Pvt Ltd · Shendurjane, Wai, Maharashtra
            </span>

            {/* Heading */}
            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight text-foreground md:text-7xl animate-fade-up stagger-2">
              From Farm
              <br />
              <span className="text-primary">to Formulation.</span>
            </h1>

            {/* Sub-text */}
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg animate-fade-up stagger-3">
              Food Technologist · B.Tech student at MIT-ADT University. Building safer, better products
              through HACCP, quality assurance, and thoughtful process design.
            </p>

            {/* Location */}
            <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground animate-fade-up stagger-4">
              <MapPin className="h-4 w-4" />
              Vaishnavi Sharad Dhamal · Katraj, Pune
            </div>

            {/* CTA buttons */}
            <div className="mt-8 flex flex-wrap gap-3 animate-fade-up stagger-5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-all hover:opacity-90 hover:-translate-y-0.5 hover:shadow-md"
              >
                Explore My Work <ArrowRight className="h-4 w-4" />
              </a>
              <button
                onClick={() => setResumeOpen(true)}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-3 text-sm font-medium text-foreground transition-all hover:bg-secondary hover:-translate-y-0.5 hover:shadow-sm cursor-pointer"
              >
                View Resume <FileText className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Hero image */}
          <div className="relative animate-fade-in stagger-3">
            <div className="absolute -left-6 bottom-6 -z-10 h-24 w-24 dot-grid opacity-60" />

            <img
              src={heroImg}
              alt="Illustrated portrait of Vaishnavi Dhamal, food technologist"
              width={1024}
              height={1280}
              className="relative mx-auto w-full max-w-[425px] animate-float"
            />
          </div>
        </div>
      </section>
    </>
  );
}
