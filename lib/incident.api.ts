
import type { Incident } from "@/types/incident";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

if (!BASE_URL) {
  throw new Error("Missing NEXT_PUBLIC_API_BASE_URL in .env.local");
}

export type CreateIncidentDTO = {
  title: string;
  description: string;
  category: "Safety" | "Maintenance";
  status: "Open" | "In Progress" | "Success";
};

export type UpdateIncidentDTO = Partial<CreateIncidentDTO>;

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options?.headers || {}),
    },
    cache: "no-store",
  });

  if (!res.ok) {
    let msg = `Request failed (${res.status})`;
    try {
      const data = await res.json();
      msg = data?.message || msg;
    } catch {}
    throw new Error(msg);
  }

  if (res.status === 204) return {} as T;

  return (await res.json()) as T;
}

export const incidentApi = {
  list: () => request<Incident[]>("/api/incidents", { method: "GET" }),

  get: (id: string) =>
    request<Incident>(`/api/incidents/${encodeURIComponent(id)}`, { method: "GET" }),

  create: (payload: CreateIncidentDTO) =>
    request<Incident>("/api/incidents", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  update: (id: string, payload: UpdateIncidentDTO) =>
    request<Incident>(`/api/incidents/${encodeURIComponent(id)}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    }),

  remove: (id: string) =>
    request<{ ok: boolean }>(`/api/incidents/${encodeURIComponent(id)}`, {
      method: "DELETE",
    }),
};
