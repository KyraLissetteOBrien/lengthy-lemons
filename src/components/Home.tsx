import { Link } from 'react-router'
import { useState, useEffect } from 'react'

interface Movie {
  id: number
  title: string
}

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://localhost:7091/api/MoviesAdminApi')
      .then((response) => {
        if (!response.ok) throw new Error('Request failed: ' + response.status)
        return response.json()
      })
      .then((data) => setMovies(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p>Loading...</p>
  if (error) return <p className="text-red-600">Could not load movies: {error}</p>

  return (
    <div>
      <h2 className="mb-4 text-2xl font-bold">Movies</h2>
      {movies.map((movie) => (
        <Link
  key={movie.id}
  to={`/movies/${movie.id}`}
  className="mb-4 block rounded bg-white p-4 shadow hover:bg-gray-100"
>
      <h3 className="text-lg font-bold">{movie.title}</h3>
      <pre className="overflow-auto text-xs">{JSON.stringify(movie, null, 2)}</pre>
    </Link>
      ))}
    </div>
  )
}