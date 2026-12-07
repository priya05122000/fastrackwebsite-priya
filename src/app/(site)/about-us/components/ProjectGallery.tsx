"use client";

import { useMemo, useState } from "react";
import ProjectCard from "@/src/components/cards/ProjectCard";
import type { Project, ProjectCategory } from "@/src/types";

type Filter = "All" | ProjectCategory;

export default function ProjectGallery({
  projects,
  categories,
}: {
  projects: Project[];
  categories: ProjectCategory[];
}) {
  const [filter, setFilter] = useState<Filter>("All");

  // Only offer tabs that have at least one project.
  const tabs = useMemo<Filter[]>(
    () => ["All", ...categories.filter((c) => projects.some((p) => p.category === c))],
    [categories, projects]
  );
  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <div>
      <div role="tablist" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const active = tab === filter;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(tab)}
              className={`type-label border px-4 py-2 transition-colors ${
                active
                  ? "border-primary bg-primary text-white"
                  : "border-line text-gray hover:border-primary hover:text-primary"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
      </p>

      <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </div>
  );
}
