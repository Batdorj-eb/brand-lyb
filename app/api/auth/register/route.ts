import { cookies } from "next/headers";
import { apiOrigin, sessionCookie } from "@/lib/server/api";

export async function POST(request: Request) {
  const payload = await request.text();
  const response = await fetch(`${apiOrigin()}/api/auth/register`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: payload,
    cache: "no-store",
  });
  const data = (await response.json()) as { token?: string; user?: unknown; store?: unknown; error?: string };
  if (!response.ok || !data.token) {
    return Response.json({ error: data.error ?? "Бүртгэж чадсангүй" }, { status: response.status });
  }
  const jar = await cookies();
  jar.set(sessionCookie.name, data.token, sessionCookie.options);
  return Response.json({ user: data.user, store: data.store });
}
