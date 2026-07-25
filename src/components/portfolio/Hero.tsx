import heroImg from "@/assets/hero-image.png";
import { ArrowRight, Download, MapPin } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 md:grid-cols-2">
        <div  className="-translate-y-9">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs text-muted-foreground shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Available for internships · Pune, India
          </span>

          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight text-foreground md:text-7xl">
            From Farm
            <br />
            <span className="text-primary">to Formulation.</span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
            Food Technologist · B.Tech student at MIT ADT University. Building safer, better products
            through HACCP, quality assurance, and thoughtful process design.
          </p>

          <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            Vaishnavi Sharad Dhamal · Katraj, Pune
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Explore My Work <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              Get in touch <Download className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -left-6 bottom-6 -z-10 h-24 w-24 dot-grid opacity-60" />

          <img
            src={heroImg}
            alt="Illustrated portrait of Vaishnavi Dhamal, food technologist"
            width={1024}
            height={1280}
          className="relative mx-auto w-full max-w-[428px]"
          />
        </div>
      </div>
    </section>
  );
}
