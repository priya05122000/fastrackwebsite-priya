import type { ApiListResponse, Project, ProjectCategory } from "@/src/types";
import { apiFetch, mediaUrl } from "@/src/lib/api";
import { CACHE_TAGS } from "@/src/lib/cache-tags";
import { cleanHtml } from "@/src/lib/html";

/** A project row as the API returns it (the admin panel's "Projects"). */
interface ApiProject {
  id: string;
  title: string | null;
  projectName: string | null;
  slug: string;
  category_id: string | null;
  location: string | null;
  shortNote: string | null;
  longDescription: string | null;
  projectImagePath: string | null;
  status: boolean | null;
  display_order: number | null;
  meta_title?: string | null;
  meta_description?: string | null;
}

interface ApiCategory {
  id: string;
  name: string;
  slug: string;
}

export async function getProjectCategories(): Promise<ApiListResponse<ProjectCategory>> {
  const { data } = await apiFetch<ApiCategory[]>("/api/project-category/all", {
    revalidate: 60,
    tags: [CACHE_TAGS.projects],
  });
  return { success: true, data: data.map((c) => ({ id: c.id, slug: c.slug, name: c.name })) };
}

/** Live projects in the order set in the admin panel. */
export async function getProjects(): Promise<ApiListResponse<Project>> {
  const [{ data }, { data: categories }] = await Promise.all([
    apiFetch<ApiProject[]>("/api/project/all", { revalidate: 60, tags: [CACHE_TAGS.projects] }),
    getProjectCategories(),
  ]);
  const names = new Map(categories.map((c) => [c.id, c.name]));

  const projects = data
    .filter((p) => p.status !== false)
    .sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0))
    .map<Project>((p) => {
      const title = p.title?.trim() || p.projectName?.trim() || p.slug;
      return {
        id: p.id,
        slug: p.slug,
        title,
        category: (p.category_id && names.get(p.category_id)) || "",
        categoryId: p.category_id ?? undefined,
        summary: p.shortNote?.trim() ?? "",
        descriptionHtml: cleanHtml(p.longDescription),
        image: p.projectImagePath ? { src: mediaUrl(p.projectImagePath), alt: title } : undefined,
        location: p.location?.trim() || undefined,
        metaTitle: p.meta_title?.trim() ?? "",
        metaDescription: p.meta_description?.trim() ?? "",
      };
    });
  return { success: true, data: projects };
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  const { data } = await getProjects();
  return data.find((p) => p.slug === slug);
}
