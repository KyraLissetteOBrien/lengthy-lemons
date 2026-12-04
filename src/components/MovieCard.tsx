import { Link } from "react-router"
import type { Movie } from "../types"

// Address of the admin site, which serves the poster images
const imageBaseUrl = "nscc-0303706-moviesadmin-b9abhuerbwgpeeck.westus3-01.azurewebsites.net"

export default function MovieCard({ movie }: { movie: Movie }) {
  return (
    <Link
      to={`/movies/${movie.id}`}
      className="block rounded bg-white p-3 shadow hover:bg-gray-100"
    >
      <img
        src={movie.imageUrl.startsWith("http") ? movie.imageUrl : imageBaseUrl + movie.imageUrl}
        alt={`${movie.title} poster`}
        className="mb-2 aspect-[2/3] w-full rounded object-cover"
      />
      <h2 className="text-center font-display font-bold">{movie.title}</h2>
    </Link>
  )
}