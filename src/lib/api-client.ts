import { env } from "@/config/env";
import type { ApiResponse } from "@/types/api";

// Typed fetch wrapper for calling our own /api routes from the frontend.
export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const base = typeof window === "undefined" ? env.appUrl : "";
  const res = await fetch(`${base}/api${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
  });
  const json = (await res.json()) as ApiResponse<T>;
  if (!json.ok) throw new Error(json.error.message);
  return json.data;
}