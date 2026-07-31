import { useEffect, useState } from "react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#certifications", label: "Certifications" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);

      // Determine active section based on scroll position
      const sections = links.map((l) => l.href.replace("#", ""));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(`#${sections[i]}`);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ── TOP BAR (before scroll) ── */}
      <header
        className="fixed inset-x-0 top-0 z-50 transition-all duration-500"
        style={{
          opacity: scrolled ? 0 : 1,
          pointerEvents: scrolled ? "none" : "auto",
          transform: scrolled ? "translateY(-100%)" : "translateY(0)",
        }}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between border-b border-border/60 px-6 py-4 bg-background/80 backdrop-blur-sm">
          {/* Left: nav links separated by dots */}
          <ul className="hidden items-center gap-0 md:flex">
            {links.map((l, i) => (
              <li key={l.href} className="flex items-center">
                {i > 0 && (
                  <span className="mx-3 h-1 w-1 rounded-full bg-muted-foreground/40" />
                )}
                <a
                  href={l.href}
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    active === l.href
                      ? "text-primary font-semibold"
                      : "text-muted-foreground"
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right: CTA */}
          <a
            href="mailto:sndhamal64@gmail.com"
            className="hidden rounded-full border border-border bg-card px-5 py-2 text-sm font-medium text-foreground shadow-sm transition-all hover:bg-primary hover:text-primary-foreground hover:border-primary md:inline-flex"
          >
            Get in Touch
          </a>
        </nav>
      </header>

      {/* ── FLOATING PILL (after scroll) ── */}
      <div
        className="fixed inset-x-0 top-5 z-50 flex justify-center transition-all duration-500"
        style={{
          opacity: scrolled ? 1 : 0,
          pointerEvents: scrolled ? "auto" : "none",
          transform: scrolled ? "translateY(0)" : "translateY(-16px)",
        }}
      >
        <nav
          className="flex items-center gap-1 rounded-full border border-border/60 px-3 py-2 shadow-lg"
          style={{
            background: "oklch(0.985 0.005 85 / 0.75)",
            backdropFilter: "blur(20px) saturate(160%)",
            WebkitBackdropFilter: "blur(20px) saturate(160%)",
            boxShadow:
              "0 4px 24px -4px oklch(0.24 0.03 260 / 0.12), 0 1px 4px oklch(0.24 0.03 260 / 0.06)",
          }}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 ${
                active === l.href
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </>
  );
}
