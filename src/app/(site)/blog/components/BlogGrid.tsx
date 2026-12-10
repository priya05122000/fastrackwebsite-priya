"use client";

import { useMemo, useState } from "react";
import BlogCard from "@/src/components/cards/BlogCard";
import Reveal from "@/src/components/common/Reveal";
import type { BlogPost } from "@/src/types";

const ALL = "All";

/** All posts with a tag filter (tabs appear only when the posts use more than one tag). */
export default function BlogGrid({ posts }: { posts: BlogPost[] }) {
  const [filter, setFilter] = useState(ALL);
  const tags = useMemo(() => [...new Set(posts.flatMap((p) => p.tags).filter(Boolean))], [posts]);
  const visible = filter === ALL ? posts : posts.filter((p) => p.tags.includes(filter));
  const tabClass = (active: boolean) =>
    `type-label border px-4 py-2 transition-colors ${
      active ? "border-primary bg-primary text-white" : "border-line text-gray hover:border-primary hover:text-primary"
    }`;

  return (
    <div>
      {tags.length > 1 && (
        <div role="tablist" aria-label="Filter articles by tag" className="flex flex-wrap gap-2">
          {[ALL, ...tags].map((tag) => (
            <button key={tag} type="button" role="tab" aria-selected={tag === filter} onClick={() => setFilter(tag)} className={tabClass(tag === filter)}>
              {tag}
            </button>
          ))}
        </div>
      )}

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "article" : "articles"}
      </p>

      {visible.length === 0 ? (
        <p className="type-body mt-10 text-gray">No articles yet. Please check back soon.</p>
      ) : (
        <Reveal key={filter} as="ul" className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3" childrenMode stagger={0.08}>
          {visible.map((post) => (
            <li key={post.slug}>
              <BlogCard post={post} />
            </li>
          ))}
        </Reveal>
      )}
    </div>
  );
}
