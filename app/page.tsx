import Hero from "../components/Hero";
import Skills from "../components/Skills";
import ProjectCard from "../components/ProjectCard";
import RevealOnScroll from "../components/RevealOnScroll";
import SectionHeading from "../components/SectionHeading";
import Link from "next/link";
import { getFeaturedProjects } from "../lib/data/projects";

export default function Home() {
  const projects = getFeaturedProjects(2);

  return (
    <div className="bg-background text-foreground">
      <Hero />
      <RevealOnScroll>
        <section className="mx-auto max-w-5xl px-6 py-16">
          <SectionHeading title="Selected Projects" subtitle="Recent work I'm proud of" />
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {projects.map((p, i) => (
              <RevealOnScroll key={p.slug} delay={i * 100}>
                <ProjectCard
                  title={p.title}
                  description={p.shortDescription}
                  tags={p.tags}
                  url={p.url}
                  github={p.github}
                  images={p.images}
                  imageDescriptions={p.imageDescriptions}
                  status={p.status}
                  caseStudyHref={p.caseStudy ? `/projects/${p.slug}` : undefined}
                />
              </RevealOnScroll>
            ))}
          </div>
          <div className="mt-8">
            <Link href="/projects" className="group inline-flex items-center gap-1 text-sm text-primary transition-colors hover:text-accent">
              View all projects
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </section>
      </RevealOnScroll>
      <RevealOnScroll>
        <Skills />
      </RevealOnScroll>
    </div>
  );
}
