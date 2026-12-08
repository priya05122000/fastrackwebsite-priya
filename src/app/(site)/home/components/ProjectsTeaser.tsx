import MediaImage from "@/src/components/common/MediaImage";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Section from "@/src/components/common/Section";
import Reveal from "@/src/components/common/Reveal";
import TextLink from "@/src/components/common/TextLink";
import { PROJECTS_HREF } from "@/src/lib/site-links";
import type { Project } from "@/src/types";

// The three portfolio groups from the client's home page copy. Each is pictured by
// the first project whose category name matches (categories come from the admin panel).
const GROUPS: { title: string; match: RegExp }[] = [
  { title: "Food processing facilities", match: /food/i },
  { title: "Hotel & restaurant projects", match: /hotel|restaurant/i },
  { title: "Healthcare & retail projects", match: /health|retail/i },
];

export default function ProjectsTeaser({ projects }: { projects: Project[] }) {
  const groups = GROUPS.map((g) => ({
    ...g,
    project: projects.find((p) => g.match.test(p.category)),
  })).filter((g) => g.project);
  if (groups.length === 0) return null;

  return (
    <Section spacing="default" className="bg-surface">
      <Reveal
        className="flex flex-col gap-4 border-b border-line pb-8 md:flex-row md:items-end md:justify-between md:gap-10"
        childrenMode
        stagger={0.08}
      >
        <div>
          <p className="type-overline text-gray">Project portfolio</p>
          <h2 className="type-display-sm uppercase tracking-[0.04em]! mt-4 max-w-2xl">
            Stainless steel projects across industries
          </h2>
        </div>
        <p className="type-body-sm max-w-sm text-gray">
          Our stainless steel fabrication solutions serve diverse commercial and industrial
          applications.
        </p>
      </Reveal>

      <Reveal as="ul" childrenMode stagger={0.08}>
        {groups.map((group, i) => (
          <li key={group.title} className="border-b border-line">
            <Link
              href={PROJECTS_HREF}
              className="group grid grid-cols-[96px_1fr_auto] items-center gap-x-5 py-5 md:grid-cols-[160px_40px_1fr_auto] md:gap-x-8 md:py-6"
            >
              <div className="relative aspect-16/10 overflow-hidden bg-white">
                {group.project?.image && (
                  <MediaImage
                    src={group.project.image.src}
                    alt={group.project.image.alt}
                    fill
                    sizes="(min-width: 768px) 160px, 96px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
              </div>
              <span className="type-overline hidden text-gray md:block">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="type-h5 uppercase tracking-[0.04em]!">{group.title}</h3>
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
    </Section>
  );
}
