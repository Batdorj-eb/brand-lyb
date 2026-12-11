import { cookies } from "next/headers";

export function apiOrigin() {
  return process.env.API_URL ?? "http://localhost:4001";
}

export const sessionCookie = {
  name: "lyb_session",
  options: {
    httpOnly: true,
    sameSite: "lax" as const,
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  },
};

export async function readSessionToken() {
  const jar = await cookies();
  return jar.get(sessionCookie.name)?.value ?? "";
}
