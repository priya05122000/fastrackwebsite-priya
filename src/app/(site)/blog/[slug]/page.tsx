import Link from "next/link";
import { notFound } from "next/navigation";
import CommonBanner from "@/src/components/common/CommonBanner";
import Section from "@/src/components/common/Section";
import Eyebrow from "@/src/components/common/Eyebrow";
import Button from "@/src/components/common/Button";
import Reveal from "@/src/components/common/Reveal";
import BlogCard from "@/src/components/cards/BlogCard";
import { getBlogBySlug,getBlogList } from "@/src/service/blogs";
import MediaImage from "@/src/components/common/MediaImage";
import { excerpt, isBlankHtml } from "@/src/lib/html";
import { pageMetadata } from "@/src/lib/seo";
import { ENQUIRY_HREF } from "@/src/lib/site-links";

export async function generateStaticParams() {
    const { data } = await getBlogList().catch(() => ({ data: [] }));
    return data.map((p) => ({ slug: p.slug }));
  }
  export async function generateMetadata({ params }: PageProps<"/products/[slug]">) {
    const { slug } = await params;
    const blog = await getBlogBySlug(slug);
    if (!blog) return {};
    return pageMetadata({
      title: blog.title,
      description:
        blog.excerpt || excerpt(blog.contentHtml) || `${blog.title}, fabricated to order by Fasttrack Metallic in Sharjah, UAE.`,
      path: `/blogs/${blog.slug}`,
      image: blog.image ? { url: blog.image.src, alt: blog.image.alt } : undefined,
    });
  }
  export default async function BlogPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const [blog, { data: all }] = await Promise.all([getBlogBySlug(slug), getBlogList()]);
  if (!blog) notFound();
  const index = all.findIndex((p) => p.slug === blog.slug);
  const others = all.filter((p) => p.slug !== blog.slug).slice(0, 3);
  const hasDescription = !isBlankHtml(blog.contentHtml);

  return (
    <>
      <CommonBanner
        eyebrow={`Blog ${String(index + 1).padStart(2, "0")}`}
        title={blog.title}
        intro={blog.excerpt || undefined}
        image={blog.image?.src}
        breadcrumbs={[{ label: "Blogs", href: "/blogs" }, { label: blog.title }]}
      />

      <Section spacing="default">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <Reveal className="flex flex-col gap-6" childrenMode stagger={0.08}>
            <Eyebrow>Overview</Eyebrow>
            {hasDescription ? (
              <div className="blog-content" dangerouslySetInnerHTML={{ __html: blog.contentHtml }} />
            ) : (
              <p className="type-body-lg text-gray">
                Contact us for the specification, sizes and finishes available for this range.
              </p>
            )}
          </Reveal>

          <Reveal className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
            {blog.image && (
              <div className="relative aspect-4/3 overflow-hidden bg-catalogue clip-corner">
                <div className="absolute inset-6">
                  <MediaImage src={blog.image.src} alt={blog.image.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-contain" />
                </div>
              </div>
            )}
            <div className="flex flex-col gap-5 bg-primary p-8 text-white">
              <p className="type-h4 uppercase tracking-[0.04em]!">Get a quote for this range</p>
              <p className="type-body-sm text-white/70">
                Share your layout, drawings or measurements and we&apos;ll come back with options and a quote.
              </p>
              <Button href={`${ENQUIRY_HREF.split("#")[0]}?blog=${blog.slug}#enquiry`} variant="light">Request a quote</Button>
            </div>
          </Reveal>
        </div>
      </Section>

      <div className="bg-surface section-y">
        <Section>
          <div className="mb-12 flex items-end justify-between gap-6">
            <h2 className="type-display-sm uppercase tracking-[0.04em]!">Other blogs</h2>
            <Link href="/blogs" className="type-label text-accent hover:underline underline-offset-4">All blogs</Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((p) => (
              <BlogCard key={p.slug} blog={p} index={all.indexOf(p)} />
            ))}
          </div>
        </Section>
      </div>

    </>
  );
}


     