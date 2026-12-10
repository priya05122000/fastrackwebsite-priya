import BlogCard from "@/src/components/cards/BlogCard";
import Reveal from "@/src/components/common/Reveal";
import type { BlogPost } from "@/src/types";

/** All published posts in a grid. */
export default function BlogGrid({ posts }: { posts: BlogPost[] }) {
  if (posts.length === 0) {
    return <p className="type-body text-gray">No articles yet. Please check back soon.</p>;
  }
  return (
    <Reveal as="ul" className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3" childrenMode stagger={0.08}>
      {posts.map((post) => (
        <li key={post.slug}>
          <BlogCard post={post} headingLevel="h2" />
        </li>
      ))}
    </Reveal>
  );
}
