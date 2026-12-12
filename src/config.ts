export const API_URL =
  import.meta.env.VITE_API_URL ?? "https://localhost:7091/api/MoviesAdminApi"

export const IMAGE_BASE_URL =
  import.meta.env.VITE_IMAGE_BASE_URL ??
  "https://nscc-0303706-moviesadmin-b9abhuerbwgpeeck.westus3-01.azurewebsites.net"

export function posterUrl(imageUrl: string) {
  return imageUrl.startsWith("http") ? imageUrl : IMAGE_BASE_URL + imageUrl
}

export async function fetchJson<T>(apiUrl: string, snapshotUrl: string): Promise<T> {
  try {
    const r = await fetch(apiUrl)
    if (r.ok) return (await r.json()) as T
  } catch {
    // API not reachable, use the saved copy below
  }
  const r = await fetch(snapshotUrl)
  const isJson = r.headers.get("content-type")?.includes("json")
  if (!r.ok || !isJson) throw new Error("Could not load data")
  return (await r.json()) as T
}