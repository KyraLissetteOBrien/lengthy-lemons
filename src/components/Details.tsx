import { useState, useEffect } from "react"
import { useParams } from "react-router"
import type { Movie } from "../types"
import Stars from "./Stars"

const apiUrl = "https://localhost:7091/api/MoviesAdminApi" // API endpoint for movies
const imageBaseUrl = "https://nscc-0303706-moviesadmin-b9abhuerbwgpeeck.westus3-01.azurewebsites.net"

export default function Details() {
  const id = useParams().id // movie id from the URL
  const [movie, setMovie] = useState<Movie | null>(null)
  const [error, setError] = useState("")

  // fetch the movie, with its published reviews, from the API
  useEffect(() => {
    fetch(`${apiUrl}/${id}`)
      .then((response) => {
        if (!response.ok) throw new Error("Request failed: " + response.status)
        return response.json()
      })
      .then((data: Movie) => setMovie(data))
      .catch((err) => setError(err.message))
  }, [id])

  if (error) return <p className="text-red-600">Could not load movie: {error}</p>
  if (!movie) return <p>Loading...</p>

  const reviews = movie.reviews ?? []
  const average =
    reviews.length > 0 ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : null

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
    <div className="grid items-start gap-8 md:grid-cols-3">
      <img
        src={movie.imageUrl.startsWith("http") ? movie.imageUrl : imageBaseUrl + movie.imageUrl}
        alt={`${movie.title} poster`}
        className="w-full rounded"
      />

      <div className="rounded bg-[#EAEDF2] p-6 shadow md:col-span-2">
        <h1 className="font-display text-4xl font-bold">
            {movie.title}
        </h1>
        <p className="mb-4 flex items-center gap-2 text-lg">
          {average === null ? (
            "No reviews yet"
          ) : (
            <>
              <Stars rating={average} />
              <span>{Number(average.toFixed(1))} out of 5</span>
            </>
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
              <p className="font-bold">
                {review.user?.name ?? "A critic"}{" "}
                <span className="font-normal">{review.rating}/5</span>
              </p>
              <p className="whitespace-pre-line">{review.description}</p>
              <p className="text-sm">{new Date(review.createdDate).toLocaleDateString()}</p>
            </div>
          ))
        )}
      </section>
    </div>
  )
}