import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Breadcrumbs from "@/src/components/common/Breadcrumbs";
import Eyebrow from "@/src/components/common/Eyebrow";
import Section from "@/src/components/common/Section";
import TextLink from "@/src/components/common/TextLink";
import Button from "@/src/components/common/Button";
import BlogCard from "@/src/components/cards/BlogCard";
import MediaImage from "@/src/components/common/MediaImage";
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
    title: post.metaTitle || post.title,
    description:
      post.metaDescription || post.excerpt || excerpt(post.contentHtml) || `${post.title}, from the Fast Track Metallic blog.`,
    path: `/blog/${post.slug}`,
    exact: Boolean(post.metaTitle && post.metaDescription),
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
      {/* Editorial layout: centred reading column, no side card. */}
      <Section width="narrow" className="page-top pb-10 lg:pb-14">
        <Breadcrumbs crumbs={[{ label: "Blog", href: "/blog" }, { label: post.title }]} className="mb-8" />
        <div className="flex flex-col gap-5">
          <Eyebrow>{[post.tags[0], date, `${post.readMinutes} min read`].filter(Boolean).join(" · ")}</Eyebrow>
          <h1 className="type-display-md capitalize tracking-[0.07em]!">{post.title}</h1>
          {post.excerpt && <p className="type-body-lg text-gray">{post.excerpt}</p>}
        </div>
      </Section>

      <Section>
        <div className="relative aspect-2/1 overflow-hidden bg-surface lg:aspect-21/9">
          <MediaImage src={post.image.src} alt={post.image.alt} fill priority sizes="(min-width: 1280px) 1100px, 100vw" className="object-cover" />
        </div>
      </Section>

      <Section width="narrow" spacing="default">
        <div className="mx-auto max-w-2xl">
          {!isBlankHtml(post.contentHtml) && (
            <article className="blog-content" dangerouslySetInnerHTML={{ __html: post.contentHtml }} />
          )}

          <div className="mt-12 flex flex-col gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
            {post.tags.length > 0 ? (
              <ul aria-label="Tags" className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <li key={tag} className="type-overline border border-line bg-white px-3 py-1.5 text-gray">
                    {tag}
                  </li>
                ))}
              </ul>
            ) : (
              <span />
            )}
            <Button href={ENQUIRY_HREF} className="self-start">Send an enquiry</Button>
          </div>
        </div>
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
                <span className="type-h5 capitalize tracking-[0.07em]! group-hover:text-primary/70">{older.title}</span>
              </Link>
            ) : <span />}
            {newer ? (
              <Link href={`/blog/${newer.slug}`} className="group flex flex-col items-end gap-2 text-right">
                <span className="type-overline inline-flex items-center gap-2 text-gray">
                  Newer
                  <ArrowRight aria-hidden size={14} className="transition-transform group-hover:translate-x-0.5" />
                </span>
                <span className="type-h5 capitalize tracking-[0.07em]! group-hover:text-primary/70">{newer.title}</span>
              </Link>
            ) : <span />}
          </nav>
        )}

        {related.length > 0 && (
          <>
            <div className="mt-14 mb-10 flex items-end justify-between gap-6">
              <h2 className="type-display-sm capitalize tracking-[0.07em]!">More articles</h2>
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
