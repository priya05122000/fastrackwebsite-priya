import Section from "@/src/components/common/Section";
import Eyebrow from "@/src/components/common/Eyebrow";
import Reveal from "@/src/components/common/Reveal";
import BlogGrid from "./components/BlogGrid";
import { getBlogList } from "@/src/service/blogs";
import { pageMetadata } from "@/src/lib/seo";

export const metadata = pageMetadata({
  title: "Industry Insights",
  description:
    "Articles from Fast Track Metallic on stainless steel fabrication, commercial kitchen equipment, furniture and sheet metal solutions.",
  path: "/blog",
});

export default async function BlogPage() {
  const { data: posts } = await getBlogList().catch(() => ({ data: [] }));
  return (
    <>
      <Section className="page-top pb-12 lg:pb-16">
        <Reveal className="flex flex-col gap-4" childrenMode stagger={0.08}>
          <Eyebrow>Fast Track Metallic · Blog</Eyebrow>
          <h1 className="type-display-md capitalize tracking-[0.07em]!">Industry insights</h1>
          <p className="type-body mt-2 max-w-xl text-gray">
            Articles on stainless steel fabrication, equipment and furniture for commercial and industrial spaces.
          </p>
        </Reveal>
      </Section>

      <Section className="pb-16 md:pb-20">
        <div className="border-t border-line pt-12 lg:pt-16">
          <BlogGrid posts={posts} />
        </div>
      </Section>
    </>
  );
}
