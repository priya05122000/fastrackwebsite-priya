import Section from "@/src/components/common/Section";
import Eyebrow from "@/src/components/common/Eyebrow";
import Reveal from "@/src/components/common/Reveal";
import ProjectGallery from "./ProjectGallery";
import { PROJECT_CATEGORIES } from "@/src/data/projects";
import type { Project } from "@/src/types";

/** All projects with category tabs. Linked from the home page as /about-us#projects. */
export default function ProjectsSection({ projects }: { projects: Project[] }) {
  return (
    <Section spacing="default" id="projects" className="scroll-mt-16 bg-surface">
      <Reveal className="mb-10 flex flex-col gap-4" childrenMode stagger={0.08}>
        <Eyebrow>Our projects</Eyebrow>
        <h2 className="type-display-sm uppercase tracking-[0.04em]!">Recent work</h2>
      </Reveal>
      <ProjectGallery projects={projects} categories={PROJECT_CATEGORIES} />
    </Section>
  );
}
