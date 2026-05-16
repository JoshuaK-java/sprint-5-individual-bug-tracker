import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

export async function apiFetch<T = unknown>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const session = await getServerSession(authOptions);
  const accessToken = session?.accessToken;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...((options.headers as Record<string, string>) || {}),
  };

  if (accessToken) {
    headers["Authorization"] = `Bearer ${accessToken}`;
  }

  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  const body = await res.json();
  if (!res.ok) {
    const err = new Error(body?.message || `HTTP ${res.status}`) as Error & {
      status: number;
      details?: Array<{ path: string; message: string }>;
    };
    err.status = res.status;
    err.details = body?.details;
    throw err;
  }
  return body as T;
}
