import MediaImage from "@/src/components/common/MediaImage";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Section from "@/src/components/common/Section";
import SectionDecor from "@/src/components/common/SectionDecor";
import Reveal from "@/src/components/common/Reveal";
import TextLink from "@/src/components/common/TextLink";
import { PROJECTS_HREF } from "@/src/lib/site-links";
import type { Project } from "@/src/types";

export default function ProjectsTeaser({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null;

  return (
    <Section spacing="default" className="overflow-hidden">
      <SectionDecor side="right" right="bundle" tilt={180} flush top />
      <div className="mx-auto max-w-5xl">
        <Reveal
          className="flex flex-col gap-4 border-b border-line pb-8 md:flex-row md:items-end md:justify-between md:gap-10"
          childrenMode
          stagger={0.08}
        >
          <div>
            <p className="type-overline text-gray">Project portfolio</p>
            <h2 className="type-display-sm capitalize tracking-[0.07em]! mt-4 max-w-2xl">
              Stainless steel projects across industries
            </h2>
          </div>
          <p className="type-h5 max-w-sm leading-snug text-primary">
            Our stainless steel fabrication solutions serve diverse commercial
            and industrial applications.
          </p>
        </Reveal>

        <Reveal as="ul" variant="zoom" childrenMode stagger={0.08}>
          {projects.map((project, i) => (
            <li key={project.slug} className="border-b border-line">
              <Link
                href={`/projects/${project.slug}`}
                className="group grid grid-cols-[96px_1fr_auto] items-center gap-x-5 py-5 md:grid-cols-[160px_40px_minmax(0,1fr)_minmax(0,1fr)_auto] md:gap-x-8 md:py-6"
              >
                <div className="relative aspect-16/10 overflow-hidden bg-surface">
                  {project.image && (
                    <MediaImage
                      src={project.image.src}
                      alt={project.image.alt}
                      fill
                      sizes="(min-width: 768px) 160px, 96px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                </div>
                <span className="type-overline hidden text-gray md:block">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="type-h5 capitalize tracking-[0.07em]!">
                  {project.title}
                </h3>
                <p className="type-body-sm hidden line-clamp-2 text-gray md:block">
                  {project.summary}
                </p>
                <span
                  aria-hidden
                  className="grid size-9 place-items-center rounded-full border border-line text-primary transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-white"
                >
                  <ArrowRight size={16} />
                </span>
              </Link>
            </li>
          ))}
        </Reveal>

        <div className="mt-8 flex justify-end">
          <TextLink href={PROJECTS_HREF}>All projects</TextLink>
        </div>
      </div>
    </Section>
  );
}
