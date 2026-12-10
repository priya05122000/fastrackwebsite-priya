import Image from "next/image";
import Link from "next/link";
import Section from "@/src/components/common/Section";
import Reveal from "@/src/components/common/Reveal";
import TextLink from "@/src/components/common/TextLink";
import type { BlogPost } from "@/src/types";

export default function LatestBlogs({ posts }: { posts: BlogPost[] }) {
  if (posts.length === 0) return null;
  return (
    <Section spacing="default" className="bg-surface">
      <div className="flex items-end justify-between gap-6 border-b border-line pb-6">
        <h2 className="type-display-sm uppercase tracking-[0.04em]!">Blogs</h2>
        <TextLink href="/blog" className="shrink-0">View all articles</TextLink>
      </div>

      <Reveal as="ul" className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6" childrenMode stagger={0.1}>
        {posts.map((post) => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}`} className="group flex flex-col gap-4">
              <div className="relative aspect-4/3 overflow-hidden bg-surface">
                <Image
                  src={post.image.src}
                  alt={post.image.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <p className="type-overline text-gray">
                {post.tags[0] && <>{post.tags[0]} · </>}
                {post.readMinutes} min
              </p>
              <h3 className="type-h5 -mt-1 transition-opacity group-hover:opacity-70">{post.title}</h3>
            </Link>
          </li>
        ))}
      </Reveal>
    </Section>
  );
}
