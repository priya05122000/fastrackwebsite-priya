import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import CommonBanner from "@/src/components/common/CommonBanner";
import Section from "@/src/components/common/Section";
import Eyebrow from "@/src/components/common/Eyebrow";
import Button from "@/src/components/common/Button";
import Reveal from "@/src/components/common/Reveal";
import TextLink from "@/src/components/common/TextLink";
import ProjectCard from "@/src/components/cards/ProjectCard";
import { getProjectBySlug, getProjects } from "@/src/service/projects";
import { getProductBySlug } from "@/src/service/products";
import { pageMetadata } from "@/src/lib/seo";
import { ENQUIRY_HREF, PROJECTS_HREF } from "@/src/lib/site-links";

// Only the known project slugs exist; anything else is a 404.
export const dynamicParams = false;

export async function generateStaticParams() {
  const { data } = await getProjects();
  return data.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return {};
  return pageMetadata({
    title: project.title,
    description: project.summary,
    path: `/projects/${project.slug}`,
    image: { url: project.image.src, alt: project.image.alt },
  });
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const [project, { data: all }] = await Promise.all([getProjectBySlug(slug), getProjects()]);
  if (!project) notFound();
  const product = project.product ? await getProductBySlug(project.product) : undefined;

  const index = all.findIndex((p) => p.slug === project.slug);
  const prev = all[(index - 1 + all.length) % all.length];
  const next = all[(index + 1) % all.length];
  // Same category first, then the rest, three in total.
  const related = [
    ...all.filter((p) => p.slug !== project.slug && p.category === project.category),
    ...all.filter((p) => p.slug !== project.slug && p.category !== project.category),
  ].slice(0, 3);

  const facts = [
    { label: "Sector", value: project.category },
    { label: "Material", value: project.material },
    { label: "Fabricated in", value: "Sharjah, UAE" },
  ];

  return (
    <>
      <CommonBanner
        eyebrow={`Project ${String(index + 1).padStart(2, "0")} · ${project.category}`}
        title={project.title}
        intro={project.summary}
        image={project.image.src}
        breadcrumbs={[{ label: "Projects", href: PROJECTS_HREF }, { label: project.title }]}
      />

      {/* Overview + project facts */}
      <Section spacing="default">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="flex flex-col lg:col-span-7" childrenMode stagger={0.08}>
            <Eyebrow>Project overview</Eyebrow>
            <h2 className="type-display-sm uppercase tracking-[0.04em]! mt-4">{project.title}</h2>
            {project.description.map((para, i) => (
              <p key={para} className={`type-body mt-6 ${i === 0 ? "text-charcoal" : "text-gray"}`}>
                {para}
              </p>
            ))}
            <h2 className="type-h4 uppercase tracking-[0.04em]! mt-10">Scope of work</h2>
            <ol className="mt-4">
              {project.scope.map((item, i) => (
                <li key={item} className="type-body flex items-baseline gap-5 border-b border-line py-3 first:border-t">
                  <span className="type-overline text-gray">{String(i + 1).padStart(2, "0")}</span>
                  {item}
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal className="lg:col-span-4 lg:col-start-9">
            <div className="flex flex-col gap-6 border border-line bg-surface p-6 sm:p-8 lg:sticky lg:top-28">
              <p className="type-overline text-gray">Project details</p>
              <dl className="flex flex-col">
                {facts.map((f) => (
                  <div key={f.label} className="flex items-baseline justify-between gap-4 border-b border-line py-3 first:pt-0">
                    <dt className="type-body-sm text-gray">{f.label}</dt>
                    <dd className="type-body-sm text-right text-charcoal">{f.value}</dd>
                  </div>
                ))}
                {product && (
                  <div className="flex items-baseline justify-between gap-4 border-b border-line py-3">
                    <dt className="type-body-sm text-gray">Product range</dt>
                    <dd className="type-body-sm text-right">
                      <Link href={`/products/${product.slug}`} className="text-primary underline underline-offset-2">
                        {product.title}
                      </Link>
                    </dd>
                  </div>
                )}
              </dl>
              <Button href={ENQUIRY_HREF}>Start a similar project</Button>
            </div>
          </Reveal>
        </div>

        <Reveal className="relative mt-16 aspect-16/9 overflow-hidden bg-surface lg:mt-20 lg:aspect-21/9">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="100vw"
            className="object-cover"
          />
        </Reveal>
      </Section>

      {/* Previous / next + related */}
      <Section spacing="default" className="bg-surface">
        <nav aria-label="Previous and next project" className="grid grid-cols-2 gap-6 border-b border-line pb-8">
          <Link href={`/projects/${prev.slug}`} className="group flex flex-col gap-2">
            <span className="type-overline inline-flex items-center gap-2 text-gray">
              <ArrowLeft aria-hidden size={14} className="transition-transform group-hover:-translate-x-0.5" />
              Previous
            </span>
            <span className="type-h5 uppercase tracking-[0.04em]! group-hover:text-primary/70">{prev.title}</span>
          </Link>
          <Link href={`/projects/${next.slug}`} className="group flex flex-col items-end gap-2 text-right">
            <span className="type-overline inline-flex items-center gap-2 text-gray">
              Next
              <ArrowRight aria-hidden size={14} className="transition-transform group-hover:translate-x-0.5" />
            </span>
            <span className="type-h5 uppercase tracking-[0.04em]! group-hover:text-primary/70">{next.title}</span>
          </Link>
        </nav>

        <div className="mt-14 mb-10 flex items-end justify-between gap-6">
          <h2 className="type-display-sm uppercase tracking-[0.04em]!">Related projects</h2>
          <TextLink href={PROJECTS_HREF} className="shrink-0">All projects</TextLink>
        </div>
        <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p) => (
            <li key={p.slug}>
              <ProjectCard project={p} />
            </li>
          ))}
        </ul>
      </Section>

    </>
  );
}
