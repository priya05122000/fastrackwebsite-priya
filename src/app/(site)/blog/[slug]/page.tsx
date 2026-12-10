import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import CommonBanner from "@/src/components/common/CommonBanner";
import Section from "@/src/components/common/Section";
import Reveal from "@/src/components/common/Reveal";
import TextLink from "@/src/components/common/TextLink";
import Button from "@/src/components/common/Button";
import BlogCard from "@/src/components/cards/BlogCard";
import { getBlogBySlug, getBlogList } from "@/src/service/blogs";
import { excerpt, isBlankHtml } from "@/src/lib/html";
import { formatDate } from "@/src/lib/date";
import { pageMetadata } from "@/src/lib/seo";
import { ENQUIRY_HREF } from "@/src/lib/site-links";

// Posts added in the admin panel later are rendered on first visit (and cached for a minute);
// an unknown slug is a 404.
export async function generateStaticParams() {
  const { data } = await getBlogList().catch(() => ({ data: [] }));
  return data.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.excerpt || excerpt(post.contentHtml) || `${post.title}, from the Fast Track Metallic blog.`,
    path: `/blog/${post.slug}`,
    image: { url: post.image.src, alt: post.image.alt },
  });
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const [post, { data: all }] = await Promise.all([getBlogBySlug(slug), getBlogList()]);
  if (!post) notFound();

  const index = all.findIndex((p) => p.slug === post.slug);
  const newer = index > 0 ? all[index - 1] : undefined;
  const older = index < all.length - 1 ? all[index + 1] : undefined;
  // Posts sharing a tag first, then the newest of the rest, three in total.
  const others = all.filter((p) => p.slug !== post.slug);
  const related = [...others.filter((p) => p.tags.some((t) => post.tags.includes(t))), ...others.filter((p) => !p.tags.some((t) => post.tags.includes(t)))].slice(0, 3);
  const date = formatDate(post.publishedAt);

  return (
    <>
      <CommonBanner
        eyebrow={[post.tags[0], date, `${post.readMinutes} min read`].filter(Boolean).join(" · ")}
        title={post.title}
        intro={post.excerpt || undefined}
        image={post.image.src}
        breadcrumbs={[{ label: "Blog", href: "/blog" }, { label: post.title }]}
      />

      <Section spacing="default" width="narrow">
        <Reveal className="flex flex-col gap-10">
          {!isBlankHtml(post.contentHtml) && <article className="blog-content" dangerouslySetInnerHTML={{ __html: post.contentHtml }} />}

          {post.tags.length > 0 && (
            <ul aria-label="Tags" className="flex flex-wrap gap-2 border-t border-line pt-8">
              {post.tags.map((tag) => (
                <li key={tag} className="type-label border border-line px-4 py-2 text-gray">
                  {tag}
                </li>
              ))}
            </ul>
          )}

          <div className="flex flex-col items-start gap-4 border border-line bg-surface p-6 sm:p-8">
            <p className="type-overline text-gray">Have a project in mind?</p>
            <Button href={ENQUIRY_HREF}>Send an enquiry</Button>
          </div>
        </Reveal>
      </Section>

      <Section spacing="default" className="bg-surface">
        {(newer || older) && (
          <nav aria-label="Newer and older articles" className="grid grid-cols-2 gap-6 border-b border-line pb-8">
            {older ? (
              <Link href={`/blog/${older.slug}`} className="group flex flex-col gap-2">
                <span className="type-overline inline-flex items-center gap-2 text-gray">
                  <ArrowLeft aria-hidden size={14} className="transition-transform group-hover:-translate-x-0.5" />
                  Older
                </span>
                <span className="type-h5 group-hover:text-primary/70">{older.title}</span>
              </Link>
            ) : <span />}
            {newer ? (
              <Link href={`/blog/${newer.slug}`} className="group flex flex-col items-end gap-2 text-right">
                <span className="type-overline inline-flex items-center gap-2 text-gray">
                  Newer
                  <ArrowRight aria-hidden size={14} className="transition-transform group-hover:translate-x-0.5" />
                </span>
                <span className="type-h5 group-hover:text-primary/70">{newer.title}</span>
              </Link>
            ) : <span />}
          </nav>
        )}

        {related.length > 0 && (
          <>
            <div className="mt-14 mb-10 flex items-end justify-between gap-6">
              <h2 className="type-display-sm uppercase tracking-[0.04em]!">More articles</h2>
              <TextLink href="/blog" className="shrink-0">All articles</TextLink>
            </div>
            <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <BlogCard post={p} />
                </li>
              ))}
            </ul>
          </>
        )}
      </Section>
    </>
  );
}
