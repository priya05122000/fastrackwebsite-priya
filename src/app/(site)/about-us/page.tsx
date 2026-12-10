import AboutIntro from "./components/AboutIntro";
import VisionMission from "./components/VisionMission";
import EquipmentSection from "./components/EquipmentSection";
import HowWeBuild from "./components/HowWeBuild";
import ProjectsSection from "./components/ProjectsSection";
import ClientsSection from "../home/components/ClientsSection";
import { getClients } from "@/src/service/clients";
import { getProjects } from "@/src/service/projects";
import { pageMetadata } from "@/src/lib/seo";

export const metadata = pageMetadata({
  title: "About Fast Track Metallic | Metal Fabrication Mumbai",
  description:
    "Learn about Fast Track Metallic's stainless steel manufacturing, sheet metal fabrication processes, commercial products and industry capabilities in Mumbai.",
  path: "/about-us",
  exact: true,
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
    </>
  );
}
