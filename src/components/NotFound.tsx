import { Link } from "react-router"

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <h1 className="mb-2 font-display text-4xl">Page not found</h1>
      <Link to="/" className="hover:underline">Back to all movies</Link>
    </div>
  )
}