import { cookies } from "next/headers";
import { apiOrigin, readSessionToken, sessionCookie } from "@/lib/server/api";

export async function GET() {
  const token = await readSessionToken();
  if (!token) return Response.json({ error: "Нэвтрэх шаардлагатай" }, { status: 401 });
  const response = await fetch(`${apiOrigin()}/api/auth/me`, {
    headers: { authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (response.status === 401) {
    const jar = await cookies();
    jar.delete(sessionCookie.name);
  }
  const body = await response.text();
  return new Response(body, {
    status: response.status,
    headers: { "content-type": response.headers.get("content-type") ?? "application/json" },
  });
}
