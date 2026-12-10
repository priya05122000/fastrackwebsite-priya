
"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/src/components/common/Reveal";
import type { BlogPost } from "@/src/types";

const ALL = "all";

/** All blogs with tag-based filtering. */
export default function BlogGrid({ blogs }: { blogs: BlogPost[] }) {
  const [filter, setFilter] = useState(ALL);

  // Get unique tags from all blogs
  const tabs = useMemo(
    () => Array.from(new Set(blogs.flatMap((b) => b.tags ?? []))),
    [blogs],
  );

  // Filter blogs based on selected tag
  const visible =
    filter === ALL
      ? blogs
      : blogs.filter((b) => b.tags?.includes(filter));

  const tabClass = (active: boolean) =>
    `type-label border px-4 py-2 transition-colors ${
      active
        ? "border-primary bg-primary text-white"
        : "border-line text-gray hover:border-primary hover:text-primary"
    }`;

  return (
    <div>
      {/* Blog tag filters */}
      {tabs.length > 0 && (
        <div
          role="tablist"
          aria-label="Filter blogs by tag"
          className="flex flex-wrap gap-2"
        >
          {[{ id: ALL, name: "All" }, ...tabs.map((tag) => ({
            id: tag,
            name: tag,
          }))].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={tab.id === filter}
              onClick={() => setFilter(tab.id)}
              className={tabClass(tab.id === filter)}
            >
              {tab.name}
            </button>
          ))}
        </div>
      )}

      {/* Number of blogs */}
      <p className="sr-only" aria-live="polite">
        Showing {visible.length}{" "}
        {visible.length === 1 ? "article" : "articles"}
      </p>

      {/* Blog cards */}
      {visible.length === 0 ? (
        <p className="type-body mt-10 text-gray">
          No articles available at the moment. Please check back soon.
        </p>
      ) : (
        <Reveal
          key={filter}
          className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
          childrenMode
          stagger={0.08}
        >
          {visible.map((blog) => (
            <Link
              key={blog.slug}
              href={`/blog/${blog.slug}`}
              className="group flex h-full flex-col"
            >
              <div className="relative aspect-4/3 overflow-hidden bg-surface">
                <Image
                  src={blog.image.src}
                  alt={blog.image.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <p className="type-overline mt-5 text-gray">
                {blog.tags[0] && <>{blog.tags[0]} · </>}
                {blog.readMinutes} min read
              </p>

              <h3 className="type-h4 mt-3 transition-opacity group-hover:opacity-70">
                {blog.title}
              </h3>

              <p className="type-body-sm mt-3 text-gray">
                {blog.excerpt}
              </p>
            </Link>
          ))}
        </Reveal>
      )}
    </div>
  );
}
