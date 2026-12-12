import { useEffect, useMemo, useState } from "react"
import type { Movie } from "../types"
import MovieCard from "./MovieCard"
import { API_URL } from "../config"

// make genre text comparable: trim, lowercase, collapse repeated spaces
const norm = (s: string) => s.trim().toLowerCase().replace(/\s+/g, " ")

export default function Home() {
  const [movies, setMovies] = useState<Movie[] | null>(null)
  const [error, setError] = useState("")
  const [attempt, setAttempt] = useState(0) // bump to retry
  const [search, setSearch] = useState("")
  const [genre, setGenre] = useState("All")
  const [sort, setSort] = useState("title")

  useEffect(() => {
    fetch(API_URL)
      .then((r) => {
        if (!r.ok) throw new Error("Request failed: " + r.status)
        return r.json()
      })
      .then((data: Movie[]) => setMovies(data))
      .catch((err) => setError(err.message))
  }, [attempt])

  // list of [key, label] pairs for the dropdown, with duplicates merged
  const genres = useMemo(() => {
    const seen = new Map<string, string>()
    for (const m of movies ?? []) {
      const key = norm(m.genre.title)
      if (!seen.has(key)) seen.set(key, m.genre.title.trim())
    }
    return [...seen]
  }, [movies])

  const visible = useMemo(() => {
    const list = (movies ?? []).filter(
      (m) =>
        (genre === "All" || norm(m.genre.title) === genre) &&
        m.title.toLowerCase().includes(search.toLowerCase())
    )
    return list.sort((a, b) => {
      if (sort === "score") return (b.averageRating ?? -1) - (a.averageRating ?? -1)
      if (sort === "year") return b.releaseDate.localeCompare(a.releaseDate)
      return a.title.localeCompare(b.title)
    })
  }, [movies, search, genre, sort])

  if (error)
    return (
      <div className="text-center">
        <p className="mb-2 text-red-700">Could not load movies: {error}</p>
        <button
          className="rounded bg-[#353963] px-4 py-2 text-white"
          onClick={() => { setError(""); setMovies(null); setAttempt((n) => n + 1) }}
        >
          Try again
        </button>
      </div>
    )
  if (!movies) return <p className="text-center">Loading...</p>

  return (
    <>
      <h1 className="pb-4 text-center font-display text-4xl">All Movies</h1>

      <div className="mb-6 flex flex-wrap justify-center gap-3">
        <input
          type="search"
          placeholder="Search titles"
          aria-label="Search movies by title"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="rounded border border-[#353963] bg-white px-3 py-2"
        />
        <select
          aria-label="Filter by genre"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          className="rounded border border-[#353963] bg-white px-3 py-2"
        >
          <option value="All">All genres</option>
          {genres.map(([key, label]) => (
            <option key={key} value={key}>{label}</option>
          ))}
        </select>
        <select
          aria-label="Sort movies"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="rounded border border-[#353963] bg-white px-3 py-2"
        >
          <option value="title">Title A–Z</option>
          <option value="score">Highest rated</option>
          <option value="year">Newest release</option>
        </select>
      </div>

      {visible.length === 0 ? (
        <p className="text-center">No movies match your search.</p>
      ) : (
        <div className="columns-2 gap-4 md:columns-3 lg:columns-4">
          {visible.map((m) => <MovieCard key={m.id} movie={m} />)}
        </div>
      )}
    </>
  )
}