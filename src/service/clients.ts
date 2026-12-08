import type { ApiListResponse, Client } from "@/src/types";
import { apiFetch, mediaUrl } from "@/src/lib/api";
import { CACHE_TAGS } from "@/src/lib/cache-tags";

/** A partner row as the API returns it (the admin panel's "Partners"). */
interface ApiPartner {
  name: string;
  logo_url: string;
  status: boolean | null;
  display_order: number | null;
}

/** Client logos, in the order set in the admin panel. */
export async function getClients(): Promise<ApiListResponse<Client>> {
  const { data } = await apiFetch<ApiPartner[]>("/api/partner/all", {
    revalidate: 60,
    tags: [CACHE_TAGS.clients],
  });
  const clients = data
    .filter((p) => p.status !== false && p.logo_url)
    .sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0))
    .map((p) => ({ name: p.name, logo: mediaUrl(p.logo_url) }));
  return { success: true, data: clients };
}
