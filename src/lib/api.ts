/**
 * Client for the Fastrack API (the `fastrackapi` project). The admin panel
 * (`fastrackadmin`) edits the same data, so what is saved there shows up here.
 */
export const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4001").replace(/\/+$/, "");

export class ApiError extends Error {
  status: number;

  constructor(status: number, path: string) {
    super(`API error: ${status} ${path}`);
    this.name = "ApiError";
    this.status = status;
  }
}

/** Envelope the API wraps every answer in. */
export interface ApiEnvelope<T> {
  status: boolean;
  statusCode: number;
  responseCode: string;
  message: string;
  data: T;
}

export async function apiFetch<T>(
  path: string,
  options?: { revalidate?: number | false; tags?: string[] },
): Promise<ApiEnvelope<T>> {
  const fetchOptions: RequestInit =
    options?.revalidate !== undefined
      ? { next: { revalidate: options.revalidate, tags: options.tags } }
      : { cache: "no-store" };

  const res = await fetch(`${API_URL}${path}`, fetchOptions);
  if (!res.ok) throw new ApiError(res.status, path);
  const body = (await res.json()) as ApiEnvelope<T>;
  if (!body.status) throw new ApiError(body.statusCode ?? 500, path);
  return body;
}

export async function apiPost<T>(path: string, body: unknown): Promise<ApiEnvelope<T>> {
  const res = await fetch(`${API_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = (await res.json().catch(() => null)) as ApiEnvelope<T> | null;
  if (!res.ok || !data?.status) {
    throw new Error(data?.message || `Request failed (${res.status})`);
  }
  return data;
}

/** Turns an uploaded file path from the API (e.g. "uploads/file-1.webp") into a full image URL. */
export function mediaUrl(path: string | null | undefined): string {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;
  return `${API_URL}/${path.replace(/^\/+/, "")}`;
}
