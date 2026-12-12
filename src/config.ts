export const API_URL =
  import.meta.env.VITE_API_URL ?? "https://localhost:7091/api/MoviesAdminApi"

export const IMAGE_BASE_URL =
  import.meta.env.VITE_IMAGE_BASE_URL ?? "https://localhost:7091"

export function posterUrl(imageUrl: string) {
  return imageUrl.startsWith("http") ? imageUrl : IMAGE_BASE_URL + imageUrl
}