import type { Metadata } from "next";
import HeroBanner from "./home/components/HeroBanner";
import AboutTeaser from "./home/components/AboutTeaser";
import ProductsSection from "./home/components/ProductsSection";
import WhyChooseUs from "./home/components/WhyChooseUs";
import WorkProcess from "./home/components/WorkProcess";
import ClientsSection from "./home/components/ClientsSection";
import Testimonial from "./home/components/Testimonial";
import ProjectsTeaser from "./home/components/ProjectsTeaser";
import LatestBlogs from "./home/components/LatestBlogs";
import ContactCta from "@/src/components/common/ContactCta";
import { getProducts } from "@/src/service/products";
import { getProjects } from "@/src/service/projects";
import { getBlogList } from "@/src/service/blogs";
import { getClients } from "@/src/service/clients";
import { getTestimonials } from "@/src/service/testimonials";
import { baseOpenGraph } from "@/src/lib/seo";

const TITLE = "Precision Sheet Metal Fabrication Mumbai | Fast Track Metallic";
const DESCRIPTION =
  "Fast Track Metallic provides precision sheet metal fabrication, stainless steel products, commercial furniture and equipment for businesses in Mumbai.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: { ...baseOpenGraph, title: TITLE, description: DESCRIPTION, url: "/" },
};

export default async function HomePage() {
  const [products, projects, blogs, testimonials, clients] = await Promise.all([
    getProducts(),
    getProjects(),
    getBlogList(),
    getTestimonials(),
    getClients(),
  ]);

  console.log("Blogs data:", blogs.data); // Log the blogs data to check its structure

  return (
    <>
      <HeroBanner />
      <AboutTeaser />
      <ProductsSection products={products.data.slice(0, 12)} />
      <WhyChooseUs />
      <ProjectsTeaser projects={projects.data.slice(0, 4)} />
      <WorkProcess />
      <Testimonial items={testimonials.data} />
      {clients.data.length > 0 && <ClientsSection clients={clients.data} />}
      <LatestBlogs posts={blogs.data.slice(0, 3)} />
      <ContactCta title="Every project starts with an idea. Let's start yours." text="" />
    </>
  );
}
