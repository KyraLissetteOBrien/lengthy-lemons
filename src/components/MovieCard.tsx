import { Link } from "react-router"
import type { Movie } from "../types"
import { posterUrl } from "../config"
import Stars from "./Stars"

export default function MovieCard({ movie }: { movie: Movie }) {
  return (
    <Link
      to={`/movies/${movie.id}`}
      className="mb-4 block break-inside-avoid rounded card-pattern p-3 shadow hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-[#353963]"
    >
      <h2 className="mb-2 rounded bg-white/70 px-2 py-1 text-center font-display font-bold backdrop-blur-sm">
        {movie.title}
      </h2>

      <img
        src={posterUrl(movie.imageUrl)}
        alt={`${movie.title} poster`}
        className="w-full rounded"
      />

      <p className="mt-2 flex items-center justify-center gap-2 rounded bg-white/70 px-2 py-1 text-center text-sm backdrop-blur-sm">
        {typeof movie.averageRating === "number" ? (
          <>
            <Stars rating={movie.averageRating} />
            {Number(movie.averageRating.toFixed(1))} out of 5
          </>
        ) : (
          "No reviews yet"
        )}
      </p>
    </Link>
  )
}