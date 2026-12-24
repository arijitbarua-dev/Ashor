import { headers } from "next/headers";
import { auth } from "@/lib/auth";

const API_BASE_URL =
  process.env.API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:5000";

const jwtCache = new Map<string, { token: string; expiresAt: number }>();

export async function getServerJwtToken(): Promise<string | null> {
  try {
    const reqHeaders = await headers();
    const session = await auth.api.getSession({ headers: reqHeaders });
    const sessionToken = session?.session?.token;
    if (!sessionToken) return null;

    const cached = jwtCache.get(sessionToken);
    if (cached && cached.expiresAt > Date.now() + 60_000) {
      return cached.token;
    }

    const res = await fetch(`${API_BASE_URL}/jwt`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sessionToken,
        email: session.user?.email,
      }),
      cache: "no-store",
    });

    if (!res.ok) return null;
    const data = (await res.json()) as { token?: string };
    if (!data.token) return null;

    jwtCache.set(sessionToken, {
      token: data.token,
      expiresAt: Date.now() + 1000 * 60 * 60 * 24,
    });
    return data.token;
  } catch {
    return null;
  }
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${path}`;
  const jwt = await getServerJwtToken();

  const res = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(jwt ? { Authorization: `Bearer ${jwt}` } : {}),
      ...(options.headers || {}),
    },
    cache: "no-store",
  });

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const errBody = await res.json();
      if (errBody?.message) message = errBody.message;
    } catch {
      // ignore non-JSON error
    }
    throw new Error(message);
  }

  return res.json() as Promise<T>;
}
