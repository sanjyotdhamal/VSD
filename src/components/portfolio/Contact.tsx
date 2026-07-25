import { Linkedin, Mail, MapPin, Phone } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-24">
      <div className="rounded-3xl border border-border bg-card p-10 md:p-16">
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-accent-foreground/70">
          — Contact
        </span>
        <h2 className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl">
          Let's build something safe,
          <br />
          nutritious, and well-made.
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
          Open to internships in beverage processing, product development, and quality
          assurance. The fastest way to reach me is email.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <a
            href="mailto:sndhamal64@gmail.com"
            className="group flex items-center gap-4 rounded-2xl border border-border bg-background p-5 transition-colors hover:border-accent"
          >
            <Mail className="h-5 w-5 text-primary" />
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Email</p>
              <p className="text-sm text-foreground">sndhamal64@gmail.com</p>
            </div>
          </a>
          <a
            href="tel:+918623863374"
            className="group flex items-center gap-4 rounded-2xl border border-border bg-background p-5 transition-colors hover:border-accent"
          >
            <Phone className="h-5 w-5 text-primary" />
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Phone</p>
              <p className="text-sm text-foreground">+91 86238 63374</p>
            </div>
          </a>
          <a
            href="http://linkedin.com/in/vaishnavi-dhamal-aa04a528a"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-4 rounded-2xl border border-border bg-background p-5 transition-colors hover:border-accent"
          >
            <Linkedin className="h-5 w-5 text-primary" />
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">LinkedIn</p>
              <p className="text-sm text-foreground">vaishnavi-dhamal</p>
            </div>
          </a>
          <div className="flex items-center gap-4 rounded-2xl border border-border bg-background p-5">
            <MapPin className="h-5 w-5 text-primary" />
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Location</p>
              <p className="text-sm text-foreground">Katraj, Pune, India</p>
            </div>
          </div>
        </div>
      </div>

      <footer className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
        <p>© {new Date().getFullYear()} Vaishnavi Sharad Dhamal</p>
        <p>Designed & built with care.</p>
      </footer>
    </section>
  );
}
