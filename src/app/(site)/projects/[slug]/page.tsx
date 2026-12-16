import Image from "next/image";
import MediaImage from "@/src/components/common/MediaImage";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Breadcrumbs from "@/src/components/common/Breadcrumbs";
import Section from "@/src/components/common/Section";
import Eyebrow from "@/src/components/common/Eyebrow";
import Button from "@/src/components/common/Button";
import Reveal from "@/src/components/common/Reveal";
import TextLink from "@/src/components/common/TextLink";
import ProjectCard from "@/src/components/cards/ProjectCard";
import { getProjectBySlug, getProjects } from "@/src/service/projects";
import { excerpt, isBlankHtml } from "@/src/lib/html";
import { pageMetadata } from "@/src/lib/seo";
import { ENQUIRY_HREF, PROJECTS_HREF } from "@/src/lib/site-links";

// Projects added in the admin panel later are rendered on first visit (and cached for a minute);
// an unknown slug is a 404.
export async function generateStaticParams() {
  const { data } = await getProjects().catch(() => ({ data: [] }));
  return data.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return {};
  return pageMetadata({
    title: project.metaTitle || project.title,
    description:
      project.metaDescription ||
      project.summary ||
      excerpt(project.descriptionHtml) ||
      `${project.title}, a project by Fasttrack Metallic in the UAE.`,
    path: `/projects/${project.slug}`,
    exact: Boolean(project.metaTitle && project.metaDescription),
    image: project.image ? { url: project.image.src, alt: project.image.alt } : undefined,
  });
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const [project, { data: all }] = await Promise.all([getProjectBySlug(slug), getProjects()]);
  if (!project) notFound();
  const hasDescription = !isBlankHtml(project.descriptionHtml);

  const index = all.findIndex((p) => p.slug === project.slug);
  const prev = all[(index - 1 + all.length) % all.length];
  const next = all[(index + 1) % all.length];
  // Same category first, then the rest, three in total.
  const related = [
    ...all.filter((p) => p.slug !== project.slug && p.categoryId === project.categoryId),
    ...all.filter((p) => p.slug !== project.slug && p.categoryId !== project.categoryId),
  ].slice(0, 3);

  const facts = [
    { label: "Sector", value: project.category },
    { label: "Location", value: project.location ?? "" },
  ].filter((f) => f.value);

  return (
    <>
      {/* Full-width picture with the title over it, then a facts strip and the story. */}
      <section className="relative isolate flex min-h-[70svh] items-end overflow-hidden bg-primary text-white">
        {project.image ? (
          <MediaImage
            src={project.image.src}
            alt={project.image.alt}
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover"
          />
        ) : (
          <Image src="/common/banner-detail.webp" alt="" fill priority sizes="100vw" className="-z-20 object-cover opacity-60" />
        )}
        <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-primary via-primary/45 to-primary/10" />
        <Section className="page-top w-full pb-10 lg:pb-14">
          <Breadcrumbs
            tone="dark"
            crumbs={[{ label: "Projects", href: PROJECTS_HREF }, { label: project.title }]}
            className="mb-8"
          />
          <Eyebrow tone="dark">{`Project ${String(index + 1).padStart(2, "0")}${project.category ? ` · ${project.category}` : ""}`}</Eyebrow>
          <h1 className="type-display-md capitalize tracking-[0.07em]! mt-4 max-w-4xl">{project.title}</h1>
        </Section>
      </section>

      {/* Facts strip */}
      <div className="border-b border-line bg-surface">
        <Section>
          <dl className="grid grid-cols-2 items-center gap-x-8 gap-y-5 py-7 sm:grid-cols-3 lg:grid-cols-[repeat(3,minmax(0,1fr))_auto]">
            {facts.map((f) => (
              <div key={f.label} className="flex flex-col gap-1">
                <dt className="type-overline text-gray">{f.label}</dt>
                <dd className="type-body text-charcoal">{f.value}</dd>
              </div>
            ))}
            <div className="col-span-2 sm:col-span-3 lg:col-span-1 lg:col-start-4">
              <Button href={ENQUIRY_HREF}>Start a similar project</Button>
            </div>
          </dl>
        </Section>
      </div>

      {/* The story: the overview stays pinned on the left while the description scrolls. */}
      <Section spacing="default">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="flex flex-col gap-4 lg:sticky lg:top-28 lg:col-span-4">
            <Eyebrow>Project overview</Eyebrow>
            {project.summary && <p className="type-h4 text-charcoal">{project.summary}</p>}
          </div>
          {hasDescription && (
            <Reveal className="lg:col-span-8">
              <div className="blog-content" dangerouslySetInnerHTML={{ __html: project.descriptionHtml }} />
            </Reveal>
          )}
        </div>
      </Section>

      {/* Previous / next + related */}
      <Section spacing="default" className="bg-surface">
        {all.length > 1 && (
          <nav aria-label="Previous and next project" className="grid grid-cols-2 gap-6 border-b border-line pb-8">
            <Link href={`/projects/${prev.slug}`} className="group flex flex-col gap-2">
              <span className="type-overline inline-flex items-center gap-2 text-gray">
                <ArrowLeft aria-hidden size={14} className="transition-transform group-hover:-translate-x-0.5" />
                Previous
              </span>
              <span className="type-h5 capitalize tracking-[0.07em]! group-hover:text-primary/70">{prev.title}</span>
            </Link>
            <Link href={`/projects/${next.slug}`} className="group flex flex-col items-end gap-2 text-right">
              <span className="type-overline inline-flex items-center gap-2 text-gray">
                Next
                <ArrowRight aria-hidden size={14} className="transition-transform group-hover:translate-x-0.5" />
              </span>
              <span className="type-h5 capitalize tracking-[0.07em]! group-hover:text-primary/70">{next.title}</span>
            </Link>
          </nav>
        )}

        {related.length > 0 && (
          <>
            <div className="mt-14 mb-10 flex items-end justify-between gap-6">
              <div>
                <Eyebrow>More work</Eyebrow>
                <h2 className="type-display-sm capitalize tracking-[0.07em]! mt-4">Related projects</h2>
              </div>
              <TextLink href={PROJECTS_HREF} className="shrink-0">All projects</TextLink>
            </div>
            <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <ProjectCard project={p} />
                </li>
              ))}
            </ul>
          </>
        )}
      </Section>

    </>
  );
}