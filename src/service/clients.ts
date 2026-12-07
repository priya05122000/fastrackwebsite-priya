import type { ApiListResponse, Client } from "@/src/types";
import { CLIENTS } from "@/src/data/clients";

// Static today; see service/products.ts for how to switch to apiFetch.

export async function getClients(): Promise<ApiListResponse<Client>> {
  return { success: true, data: CLIENTS };
}
