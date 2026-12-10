import AboutIntro from "./components/AboutIntro";
import VisionMission from "./components/VisionMission";
import EquipmentSection from "./components/EquipmentSection";
import HowWeBuild from "./components/HowWeBuild";
import Leadership from "./components/Leadership";
import ProjectsSection from "./components/ProjectsSection";
import ClientsSection from "../home/components/ClientsSection";
import { getClients } from "@/src/service/clients";
import { getProjects } from "@/src/service/projects";
import { pageMetadata } from "@/src/lib/seo";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Fasttrack Metallic Ind. L.L.C crafts premium stainless steel solutions for food, hospitality, healthcare and construction from Industrial Area 17, Sharjah, built to ISO standards.",
  path: "/about-us",
});

export default async function AboutPage() {
  const [clients, projects] = await Promise.all([getClients(), getProjects()]);
  return (
    <>
      <AboutIntro />
      <ClientsSection clients={clients.data} />
      <VisionMission />
      <EquipmentSection />
      <ProjectsSection projects={projects.data} />
      <HowWeBuild />
      <Leadership />
    </>
  );
}
