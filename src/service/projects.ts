import type { ApiListResponse, Project } from "@/src/types";
import { PROJECTS } from "@/src/data/projects";

// Static today; see service/products.ts for how to switch to apiFetch.

export async function getProjects(): Promise<ApiListResponse<Project>> {
  return { success: true, data: PROJECTS };
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  return PROJECTS.find((p) => p.slug === slug);
}
