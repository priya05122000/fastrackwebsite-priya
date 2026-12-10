import Section from "@/src/components/common/Section";
import Eyebrow from "@/src/components/common/Eyebrow";
import Reveal from "@/src/components/common/Reveal";
import {getBlogBySlug ,getBlogList} from "@/src/service/blogs";
import { pageMetadata } from "@/src/lib/seo";
import BlogGrid from "./components/BlogGrid";

export const metadata =pageMetadata ({
    title:"Blog",
    description:
    "Stainless steel hotel and restaurant furniture, storage shelving, food industry equipment, retail displays and healthcare furniture, fabricated to order in Sharjah, UAE.",
  path: "/blog",
  
});

export default async function BlogPage() {
    const { data: blogs } = await getBlogList();
  return(
    <>
    {/*intro*/}
    <Section className="page-top pb-12 lg:pb-16">
        <Reveal className="flex flex-col gap-4" childrenMode stagger={0.08}>
          <Eyebrow>Latest insights</Eyebrow>
          <h1 className="type-display-md uppercase tracking-[0.04em]!">Our Blog</h1>
          <p className="type-body max-w-xl text-gray">
          Explore our latest articles, industry insights, and expert tips
            on stainless steel fabrication and commercial kitchen equipment.
          </p>
        </Reveal>
      </Section>
      {/* Ranges */}
      <Section className="pb-16 md:pb-20">
        <div className="border-t border-line pt-12 lg:pt-16">
          <Reveal className="flex flex-col gap-4" childrenMode stagger={0.08}>
            <Eyebrow>Our articles</Eyebrow>
            <h2 className="type-display-sm uppercase tracking-[0.04em]!">Explore our insights</h2>
          </Reveal>
          <div className="mt-10 lg:mt-12">
            <BlogGrid blogs={blogs}/>
          </div>
        </div>
      </Section>
    </>
  );
}