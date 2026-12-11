export class ApiError extends Error {}

export async function backend<T>(path: string, init?: RequestInit): Promise<T> {
  const isForm = typeof FormData !== "undefined" && init?.body instanceof FormData;
  const response = await fetch(`/api/backend${path}`, {
    ...init,
    headers: {
      ...(init?.body && !isForm ? { "content-type": "application/json" } : {}),
      ...init?.headers,
    },
  });
  const text = await response.text();
  const data = text ? (JSON.parse(text) as { error?: string }) : null;
  if (!response.ok) throw new ApiError(data?.error ?? "Алдаа гарлаа");
  return data as T;
}
