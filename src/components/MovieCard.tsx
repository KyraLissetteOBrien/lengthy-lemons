import { Link } from "react-router"
import type { Movie } from "../types"

// Address of the admin site, which serves the poster images
const imageBaseUrl = "https://nscc-0303706-moviesadmin-b9abhuerbwgpeeck.westus3-01.azurewebsites.net"

export default function MovieCard({ movie }: { movie: Movie }) {
  return (
    <Link
      to={`/movies/${movie.id}`}
      className="mb-4 block break-inside-avoid rounded bg-white p-3 shadow hover:bg-gray-100"
    >
      <h2 className="mb-2 text-center font-display font-bold">{movie.title}</h2>
      <img
        src={movie.imageUrl.startsWith("http") ? movie.imageUrl : imageBaseUrl + movie.imageUrl}
        alt={`${movie.title} poster`}
        className="w-full rounded"
      />
      <p className="text-center text-sm">
  {typeof movie.averageRating === "number" ? (
    <>
      <span className="text-amber-500">★</span> {Number(movie.averageRating.toFixed(1))} out of 5
    </>
  ) : (
    "No reviews yet"
  )}
</p>
    </Link>
  )
}