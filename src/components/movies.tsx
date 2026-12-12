// import { useState, useEffect } from "react"
// import type { Movie } from "../types"
// import MovieCard from "./MovieCard"

// const apiUrl = "https://localhost:7091/api/MoviesAdminApi" // API endpoint for movies

// export default function Movies() {
//   const [movies, setMovies] = useState<Movie[] | null>(null) // movies from the API
//   const [error, setError] = useState("")

//   // fetch movies from API
//   useEffect(() => {
//     fetch(apiUrl)
//       .then((response) => {
//         if (!response.ok) throw new Error("Request failed: " + response.status)
//         return response.json()
//       })
//       .then((data: Movie[]) => setMovies(data))
//       .catch((err) => setError(err.message))
//   }, [])

//   if (error) return <p className="text-red-600">Could not load movies: {error}</p>
//   if (!movies) return <p>Loading...</p>

//   return (
//     <>
//       <h1 className="pb-4 font-display text-4xl text-center">All Movies</h1>
//       <div className="columns-2 gap-4 md:columns-3 lg:columns-4">
//         {movies.map((movie) => (
//           <MovieCard key={movie.id} movie={movie} />
//         ))}
//       </div>
//     </>
//   )
// }