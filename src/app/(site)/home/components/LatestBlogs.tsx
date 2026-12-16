import Section from "@/src/components/common/Section";
import SectionDecor from "@/src/components/common/SectionDecor";
import Eyebrow from "@/src/components/common/Eyebrow";
import Reveal from "@/src/components/common/Reveal";
import TextLink from "@/src/components/common/TextLink";
import BlogCard from "@/src/components/cards/BlogCard";
import type { BlogPost } from "@/src/types";

export default function LatestBlogs({ posts }: { posts: BlogPost[] }) {
  if (posts.length === 0) return null;
  return (
    <Section spacing="default">
      <SectionDecor side="right" />
      <div className="flex items-end justify-between gap-6 border-b border-line pb-6">
        <div>
          <Eyebrow>Latest articles</Eyebrow>
          <h2 className="type-display-sm capitalize tracking-[0.07em]! mt-4">Blogs</h2>
        </div>
        <TextLink href="/blog" className="shrink-0">View all articles</TextLink>
      </div>

      <Reveal as="ul" className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3" childrenMode stagger={0.1}>
        {posts.map((post) => (
          <li key={post.slug}>
            <BlogCard post={post} />
          </li>
        ))}
      </Reveal>
    </Section>
  );
}
