import { Routes, Route, Link } from 'react-router'
import Home from './components/Home'
import Movies from './components/movies'
import Details from './components/Details'
import logo from './assets/lemon-logo.png'

function App() {
  return (
  <div className="flex min-h-screen flex-col bg-[#DDEABA] text-[#353963]">
    <header className="bg-[#AFD281] p-4 text-[#1E2140]">
      <div className="mx-auto flex max-w-5xl items-center justify-between">
        <Link to="/" className="font-display text-4xl font-black">Lengthy Lemons</Link>
        <div className="flex items-center gap-4">
        <nav className="flex gap-4">
          <Link to="/" className="rounded px-3 py-1 text-lg font-bold transition-colors hover:bg-[#353963] hover:text-[#FFE322]">Home</Link>
          <Link to="/movies" className="rounded px-3 py-1 text-lg font-bold transition-colors hover:bg-[#353963] hover:text-[#FFE322]">Movies</Link>
        </nav>
        <Link to="/">
          <img src={logo} alt="Lengthy Lemons logo" className="h-12 w-auto" />
        </Link>
      </div>
      </div>
    </header>

    <main className="mx-auto w-full max-w-5xl flex-1 p-4">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/movies/:id" element={<Details />} />
      </Routes>
    </main>

    <footer className="bg-[#AFD281] p-4 text-center text-sm text-[#353963]">
      © 2026 Lengthy Lemons
    </footer>
  </div>
)
}

export default App