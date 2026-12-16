import Section from "@/src/components/common/Section";
import Eyebrow from "@/src/components/common/Eyebrow";
import Reveal from "@/src/components/common/Reveal";
import ProjectCard from "@/src/components/cards/ProjectCard";
import type { Project } from "@/src/types";

/** The three latest projects. Always rendered so the /about-us#projects link has a target. */
export default function ProjectsSection({ projects }: { projects: Project[] }) {
  return (
    <Section spacing="default" id="projects" className="scroll-mt-16 bg-surface">
      <Reveal className="mb-10 flex flex-col gap-4" childrenMode stagger={0.08}>
        <Eyebrow>Our projects</Eyebrow>
        <h2 className="type-display-sm capitalize tracking-[0.07em]!">Recent work</h2>
      </Reveal>
      {projects.length === 0 && (
        <p className="type-body text-gray">Our project gallery is being updated. Please check back soon.</p>
      )}
      <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {projects.slice(0, 3).map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} showCategory={false} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
