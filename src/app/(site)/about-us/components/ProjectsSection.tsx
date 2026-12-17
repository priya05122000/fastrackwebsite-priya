import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Section from "@/src/components/common/Section";
import SectionDecor from "@/src/components/common/SectionDecor";
import Eyebrow from "@/src/components/common/Eyebrow";
import Reveal from "@/src/components/common/Reveal";
import MediaImage from "@/src/components/common/MediaImage";
import type { Project } from "@/src/types";

/** The three latest projects as full-width rows: picture on one side, text on the other, alternating. Always rendered so the /about-us#projects link has a target. */
export default function ProjectsSection({ projects }: { projects: Project[] }) {
  const items = projects.slice(0, 3);
  return (
    <Section spacing="default" id="projects" className="scroll-mt-16 bg-surface">
      <SectionDecor side="right" right="bundle" tilt={180} flush top />
      <div className="mx-auto max-w-5xl">
      <Reveal className="mb-10 flex flex-col gap-4" childrenMode stagger={0.08}>
        <Eyebrow>Our projects</Eyebrow>
        <h2 className="type-display-sm capitalize tracking-[0.07em]!">Recent work</h2>
      </Reveal>
      {items.length === 0 && (
        <p className="type-body text-gray">Our project gallery is being updated. Please check back soon.</p>
      )}
      <ul className="flex flex-col border-t border-line">
        {items.map((project, i) => (
          <li key={project.slug} className="border-b border-line">
            <Link
              href={`/projects/${project.slug}`}
              className="group grid items-center gap-6 py-8 lg:grid-cols-12 lg:gap-12 lg:py-10"
            >
              <div
                className={`relative aspect-3/2 overflow-hidden bg-white lg:col-span-5 ${i % 2 === 1 ? "lg:order-2" : ""}`}
              >
                {project.image && (
                  <MediaImage
                    src={project.image.src}
                    alt={project.image.alt}
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                )}
              </div>
              <div className={`flex flex-col gap-5 lg:col-span-7 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                <span aria-hidden className="type-display-sm tabular-nums text-primary/30">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="type-h3 capitalize tracking-[0.07em]!">{project.title}</h3>
                {project.summary && <p className="type-body text-gray">{project.summary}</p>}
                <span className="type-overline inline-flex items-center gap-2 text-primary">
                  View project
                  <ArrowUpRight
                    aria-hidden
                    size={16}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      </div>
    </Section>
  );
}
