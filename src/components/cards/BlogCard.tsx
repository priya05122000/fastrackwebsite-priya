import Link from "next/link";
import { ExternalLink } from "lucide-react";
import MediaImage from "@/src/components/common/MediaImage";
import type { BlogPost } from "@/src/types";

export default function BlogCard({ post, headingLevel = "h3" }: { post: BlogPost; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  const d = new Date(post.publishedAt);
  const date = Number.isNaN(d.getTime())
    ? ""
    : `On ${d.getUTCDate()}, ${["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][d.getUTCMonth()]}. ${d.getUTCFullYear()},`;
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
      {date && <p className="-mb-1 text-sm italic text-gray">{date}</p>}
      {/* {post.tags[0] && <p className="type-overline text-gray">{post.tags[0]}</p>} */}
      <Heading className="type-h5 capitalize tracking-[0.07em]! -mt-1 transition-opacity group-hover:opacity-70">{post.title}</Heading>
      {post.excerpt && <p className="type-body-sm -mt-1 line-clamp-3 text-gray">{post.excerpt}</p>}
      <div className="mt-auto flex items-center justify-between gap-4 border-t border-primary/20 pt-4">
        <p className="type-overline text-gray/80">
          {[`${post.readMinutes} min read`, post.author && `By ${post.author}`].filter(Boolean).join(" · ")}
        </p>
        <ExternalLink aria-hidden size={14} className="shrink-0 text-gray/80 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>
    </Link>
  );
}
