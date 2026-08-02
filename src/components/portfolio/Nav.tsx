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
      setScrolled(window.scrollY > 40);

      // Determine active section based on scroll position
      const sections = links.map((l) => l.href.replace("#", ""));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 140) {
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
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center pointer-events-none transition-all duration-500 ease-out pt-0 sm:pt-2 md:pt-4 px-2 sm:px-4">
      <nav
        className={`pointer-events-auto flex items-center justify-between transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled
            ? "w-full max-w-3xl rounded-full border border-border/70 bg-card/70 backdrop-blur-3xl px-3 py-2 shadow-2xl shadow-foreground/8 ring-1 ring-black/5"
            : "w-full max-w-6xl rounded-2xl md:rounded-full border border-border/40 bg-background/60 backdrop-blur-2xl px-5 py-3.5 shadow-xs"
        }`}
        style={{
          backdropFilter: scrolled ? "blur(10px) saturate(150%)" : "blur(14px) saturate(150%)",
          WebkitBackdropFilter: scrolled ? "blur(10px) saturate(150%)" : "blur(14px) saturate(150%)",
        }}
      >
        {/* Nav Links */}
        <ul className="flex items-center justify-center gap-0.5 sm:gap-1 mx-auto md:mx-0 overflow-x-auto no-scrollbar py-0.5 px-1">
          {links.map((l) => {
            const isActive = active === l.href;
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`relative rounded-full font-medium transition-all duration-300 inline-block whitespace-nowrap ${
                    scrolled
                      ? "px-2.5 sm:px-3 py-1 text-xs"
                      : "px-3 sm:px-3.5 py-1.5 text-xs sm:text-sm"
                  } ${
                    isActive
                      ? "bg-primary text-primary-foreground shadow-xs font-semibold"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                  }`}
                >
                  {l.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right CTA Button */}
        <a
          href="#contact"
          className={`inline-flex items-center justify-center rounded-full font-medium transition-all duration-300 ${
            scrolled
              ? "px-3.5 py-1 text-xs border border-border bg-background text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary shadow-2xs"
              : "px-4 py-1.5 text-xs sm:text-sm border border-border/80 bg-card text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary shadow-xs"
          }`}
        >
          Get in Touch
        </a>
      </nav>
    </header>
  );
}

