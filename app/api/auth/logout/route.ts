import { cookies } from "next/headers";
import { apiOrigin, readSessionToken, sessionCookie } from "@/lib/server/api";

export async function POST() {
  const token = await readSessionToken();
  if (token) {
    await fetch(`${apiOrigin()}/api/auth/logout`, {
      method: "POST",
      headers: { authorization: `Bearer ${token}` },
      cache: "no-store",
    }).catch(() => undefined);
  }
  const jar = await cookies();
  jar.delete(sessionCookie.name);
  return Response.json({ ok: true });
}
