import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Breadcrumbs from "@/src/components/common/Breadcrumbs";
import Section from "@/src/components/common/Section";
import TextLink from "@/src/components/common/TextLink";
import Button from "@/src/components/common/Button";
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
  // Sidebar: posts sharing a tag first, then the newest of the rest, three in total.
  const recent = [...others.filter((p) => p.tags.some((t) => post.tags.includes(t))), ...others.filter((p) => !p.tags.some((t) => post.tags.includes(t)))].slice(0, 3);
  const date = formatDate(post.publishedAt);

  return (
    <>
      {/* Split hero: brand panel with the title, post image on the right. */}
      <section className="page-top bg-primary text-white">
        <div className="grid lg:grid-cols-2">
          <div className="flex flex-col justify-center gap-5 px-6 py-12 sm:px-10 lg:py-20 lg:pr-14 lg:pl-[max(2.5rem,calc((100vw-75rem)/2))]">
            <Breadcrumbs crumbs={[{ label: "Blog", href: "/blog" }, { label: post.title }]} tone="dark" className="mb-4" />
            <h1 className="type-display-md capitalize tracking-[0.07em]! text-white">{post.title}</h1>
            {post.excerpt && <p className="type-body text-white/75">{post.excerpt}</p>}
          </div>
          <div className="relative min-h-64 sm:min-h-96 lg:min-h-120">
            <MediaImage src={post.image.src} alt={post.image.alt} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
        <div className="border-t border-white/15 px-6 py-4 sm:px-10 lg:px-[max(2.5rem,calc((100vw-75rem)/2))]">
          <p className="type-overline text-white/80">{[post.tags[0], date, `${post.readMinutes} min read`].filter(Boolean).join(" · ")}</p>
        </div>
      </section>

      {/* Author and date on the left, excerpt as a pull-quote on the right. */}
      {(post.author || post.excerpt) && (
        <Section className="bg-surface" spacing="default">
          <div className="grid gap-8 lg:grid-cols-[1fr_2.2fr] lg:gap-12">
            <div className="flex flex-col gap-6">
              {post.author && (
                <div>
                  <p className="type-overline text-gray">Written by</p>
                  <p className="type-h5 mt-1">{post.author}</p>
                </div>
              )}
              {date && <p className="type-overline text-gray">{date}</p>}
            </div>
            {post.excerpt && <p className="type-h3 text-primary">{post.excerpt}</p>}
          </div>
        </Section>
      )}

      <Section spacing="default">
        <div className="grid gap-12 lg:grid-cols-[1fr_2.2fr] lg:gap-12">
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
              </div>
            </aside>
          )}

          <div className="order-1 min-w-0 lg:order-2">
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
        </div>
      </Section>

      {(newer || older) && (
        <Section spacing="default" className="bg-surface">
          <nav aria-label="Newer and older articles" className="grid grid-cols-2 gap-6">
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
        </Section>
      )}
    </>
  );
}
