import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Breadcrumbs from "@/src/components/common/Breadcrumbs";
import Eyebrow from "@/src/components/common/Eyebrow";
import BlogCard from "@/src/components/cards/BlogCard";
import Section from "@/src/components/common/Section";
import SectionDecor from "@/src/components/common/SectionDecor";
import TextLink from "@/src/components/common/TextLink";
import MediaImage from "@/src/components/common/MediaImage";
import { getBlogBySlug, getBlogList } from "@/src/service/blogs";
import { excerpt, isBlankHtml } from "@/src/lib/html";
import { formatDate } from "@/src/lib/date";
import { pageMetadata } from "@/src/lib/seo";
import ShareLinks from "@/src/components/common/ShareLinks";
import { SITE_URL } from "@/src/lib/site-links";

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
  // Sidebar: posts sharing a tag first, then the newest of the rest, three in total.
  const recent = [...others.filter((p) => p.tags.some((t) => post.tags.includes(t))), ...others.filter((p) => !p.tags.some((t) => post.tags.includes(t)))].slice(0, 3);
  const date = formatDate(post.publishedAt);

  return (
    <>
      {/* Solid banner with the title, then the picture below it. */}
      <section className="bg-linear-to-r from-primary from-30% via-[#1b2fa8] via-50% to-[#2f6bd6] to-80% text-white">
        <Section className="page-top w-full pb-10 lg:pb-14">
          <Breadcrumbs tone="dark" crumbs={[{ label: "Blog", href: "/blog" }, { label: post.title }]} className="mb-8" />
          <Eyebrow tone="dark">{[post.tags[0], date, `${post.readMinutes} min read`].filter(Boolean).join(" · ")}</Eyebrow>
          <h1 className="type-display-md capitalize tracking-[0.07em]! mt-4 max-w-4xl">{post.title}</h1>
        </Section>
      </section>

      <Section spacing="default">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr_0.6fr] lg:gap-12">
          {recent.length > 0 && (
            <aside aria-label="Recent articles" className="order-2 lg:order-1">
              <div className="lg:sticky lg:top-28">
                <h2 className="type-h5 capitalize tracking-[0.07em]! mb-6">Recent articles</h2>
                <ul className="flex flex-col gap-6">
                  {recent.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/blog/${p.slug}`} className="group flex items-center gap-4">
                        <div className="relative size-16 shrink-0 overflow-hidden bg-surface">
                          <MediaImage src={p.image.src} alt={p.image.alt} fill sizes="64px" className="object-cover" />
                        </div>
                        <div className="flex flex-col gap-1">
                          <span className="type-body-sm line-clamp-3 group-hover:text-primary/70">{p.title}</span>
                          <span className="type-overline text-gray">Read more</span>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
                <TextLink href="/blog" className="mt-8 inline-block">All articles</TextLink>
                <div className="mt-8">
                  <ShareLinks url={`${SITE_URL}/blog/${post.slug}`} title={post.title} className="flex-wrap" />
                </div>
              </div>
            </aside>
          )}

          <div className="order-1 min-w-0 lg:order-2">
            <div className="relative mb-10 aspect-2/1 overflow-hidden bg-surface">
              <MediaImage src={post.image.src} alt={post.image.alt} fill priority sizes="(min-width: 1280px) 700px, 100vw" className="object-cover" />
            </div>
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
            </div>
          </div>

          {(post.author || date || post.excerpt) && (
            <aside aria-label="Article details" className="order-3">
              <div className="flex flex-col gap-6 lg:sticky lg:top-28">
                <div className="flex flex-col gap-2">
                  {post.author && (
                    <div>
                      <p className="type-overline text-gray">Written by</p>
                      <p className="type-h5 mt-1">{post.author}</p>
                    </div>
                  )}
                  {date && <p className="type-overline text-gray">{date}</p>}
                </div>
                {post.excerpt && <p className="type-body text-primary">{post.excerpt}</p>}
              </div>
            </aside>
          )}
        </div>
      </Section>

      <Section spacing="default" className="bg-surface">
        <SectionDecor side="left" />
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

        {recent.length > 0 && (
          <>
            <div className="mt-14 mb-10 flex items-end justify-between gap-6">
              <div>
                <Eyebrow>Keep reading</Eyebrow>
                <h2 className="type-display-sm capitalize tracking-[0.07em]! mt-4">More articles</h2>
              </div>
              <TextLink href="/blog" className="shrink-0">All articles</TextLink>
            </div>
            <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {recent.map((p) => (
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
