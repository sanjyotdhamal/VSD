import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { ProcessRibbon } from "@/components/portfolio/ProcessRibbon";
import { About } from "@/components/portfolio/About";
import { Education } from "@/components/portfolio/Education";
import { Experience } from "@/components/portfolio/Experience";
import { Skills } from "@/components/portfolio/Skills";
import { Certifications } from "@/components/portfolio/Certifications";
import { Projects } from "@/components/portfolio/Projects";
import { Achievements } from "@/components/portfolio/Achievements";
import { Contact } from "@/components/portfolio/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vaishnavi Dhamal — Food Technologist Portfolio" },
      {
        name: "description",
        content:
          "Portfolio of Vaishnavi Sharad Dhamal — B.Tech Food Technology at MIT ADT Pune. HACCP, QA/QC, food safety, product development, and beverage processing.",
      },
      { property: "og:title", content: "Vaishnavi Dhamal — Food Technologist Portfolio" },
      {
        property: "og:description",
        content:
          "From farm to formulation — food safety, quality assurance, and product development.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <ProcessRibbon />
      <About />
      <Education />
      <Experience />
      <Skills />
      <Certifications />
      <Projects />
      <Achievements />
      <Contact />
    </main>
  );
}
