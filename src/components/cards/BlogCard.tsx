import Link from "next/link";
import MediaImage from "@/src/components/common/MediaImage";
import { formatDate } from "@/src/lib/date";
import type { BlogPost } from "@/src/types";

export default function BlogCard({ post, headingLevel = "h3" }: { post: BlogPost; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  const date = formatDate(post.publishedAt);
  return (
    <Link href={`/blog/${post.slug}`} className="group flex h-full flex-col gap-4">
      <div className="relative aspect-4/3 overflow-hidden bg-surface">
        <MediaImage
          src={post.image.src}
          alt={post.image.alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      {post.tags[0] && <p className="type-overline text-gray">{post.tags[0]}</p>}
      <Heading className="type-h5 capitalize tracking-[0.07em]! -mt-1 transition-opacity group-hover:opacity-70">{post.title}</Heading>
      {post.excerpt && <p className="type-body-sm -mt-1 line-clamp-3 text-gray">{post.excerpt}</p>}
      <p className="type-overline mt-auto text-gray/80">
        {[date, `${post.readMinutes} min read`, post.author && `By ${post.author}`].filter(Boolean).join(" · ")}
      </p>
    </Link>
  );
}
