const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4001";

export function mediaUrl(path: string) {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${apiUrl}${path}`;
}
