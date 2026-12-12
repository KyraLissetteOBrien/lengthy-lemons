import { useState, useEffect } from "react"
import { useParams, Link } from "react-router"
import type { Movie } from "../types"
import Stars from "./Stars"
import { API_URL, fetchJson, posterUrl } from "../config"

export default function Details() {
  const id = useParams().id // movie id from the URL
  const [movie, setMovie] = useState<Movie | null>(null)
  const [error, setError] = useState("")

  // fetch the movie, with its published reviews (live API, or saved copy)
  useEffect(() => {
    fetchJson<Movie>(`${API_URL}/${id}`, `/snapshot/movie-${id}.json`)
      .then((data) => setMovie(data))
      .catch((err) => setError(err.message))
  }, [id])

  if (error)
    return (
      <div>
        <p className="mb-2 text-red-700">Could not load movie: {error}</p>
        <Link to="/" className="hover:underline">Back to all movies</Link>
      </div>
    )
  if (!movie) return <p>Loading...</p>

  const reviews = [...(movie.reviews ?? [])].sort((a, b) =>
  b.createdDate.localeCompare(a.createdDate)
) // newest first
  const average =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
      : null

  const details = [
    ["Genre", movie.genre.title],
    ["Rating", movie.audienceRating.title],
    ["Runtime", `${movie.runtime} hours`],
    ["Release year", new Date(movie.releaseDate).getFullYear()],
    ["Directors", movie.directors],
    ["Description", movie.description],
    ["Synopsis", movie.synopsis],
    ["Fun fact", movie.funFact],
    ["Added", new Date(movie.createdDate).toLocaleDateString()],
  ]

  return (
    <div>
      <Link to="/" className="mb-4 inline-block hover:underline">← Back to all movies</Link>

      <div className="grid items-start gap-8 md:grid-cols-3">
        <img
          src={posterUrl(movie.imageUrl)}
          alt={`${movie.title} poster`}
          className="w-full rounded"
        />

        <div className="rounded bg-[#EAEDF2] p-6 shadow md:col-span-2">
          <h1 className="font-display text-4xl font-bold">{movie.title}</h1>
          <p className="mb-4 flex items-center gap-2 text-lg">
            {typeof average === "number" ? (
              <>
                <Stars rating={average} />
                <span>{Number(average.toFixed(1))} out of 5</span>
              </>
            ) : (
              "No reviews yet"
            )}
          </p>
          <dl className="space-y-3">
            {details.map(([label, value]) => (
              <div key={label}>
                <dt className="font-bold">{label}</dt>
                <dd className="whitespace-pre-line">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <section className="md:col-span-3">
          <h2 className="mb-4 font-display text-3xl font-extrabold">Critic reviews</h2>
          {reviews.length === 0 ? (
            <p>No published reviews yet.</p>
          ) : (
            reviews.map((review) => (
              <div key={review.id} className="mb-4 rounded bg-[#EAEDF2] p-4 shadow">
                <p className="flex items-center gap-1 font-bold">
                  {review.user?.name ?? "A critic"}
                  <img src="/lemon-logo.png" alt="" className="ml-2 h-5 w-auto" />
                  <span className="font-normal">{review.rating}/5</span>
                </p>
                <p className="whitespace-pre-line">{review.description}</p>
                <p className="text-sm">{new Date(review.createdDate).toLocaleDateString()}</p>
              </div>
            ))
          )}
        </section>
      </div>
    </div>
  )
}