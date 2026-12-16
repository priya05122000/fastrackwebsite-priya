import MediaImage from "@/src/components/common/MediaImage";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/src/types";

export default function ProjectCard({
  project,
  showCategory = true,
  number,
}: {
  project: Project;
  showCategory?: boolean;
  /** Optional position label shown above the image, at the right end. */
  number?: number;
}) {
  return (
    <Link href={`/projects/${project.slug}`} className="group flex flex-col gap-4">
      {number !== undefined && (
        <span aria-hidden className="type-h3 text-right tabular-nums text-primary">
          {String(number).padStart(2, "0")}
        </span>
      )}
      <div className="relative aspect-4/3 overflow-hidden bg-surface">
        {project.image && (
          <MediaImage
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        )}
      </div>
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          {showCategory && project.category && <span className="type-overline text-gray">{project.category}</span>}
          <h3 className="type-h5 capitalize tracking-[0.07em]!">{project.title}</h3>
          {project.summary && <p className="type-body-sm line-clamp-2 text-gray">{project.summary}</p>}
        </div>
        <span
          aria-hidden
          className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-primary transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-white"
        >
          <ArrowUpRight size={16} />
        </span>
      </div>
    </Link>
  );
}
