import { Routes, Route, Link } from 'react-router'
import Home from './components/Home'
import Details from './components/Details'
import logo from './assets/lemon-logo.png'
import NotFound from './components/NotFound'

function App() {
  return (
  <div className="flex min-h-screen flex-col bg-[#DDEABA] text-[#353963]">
    <header className="bg-[#AFD281] p-4 text-[#2f4858]">
      <div className="mx-auto flex max-w-5xl items-center justify-between">
        <Link to="/" className="flex items-center gap-3 font-display text-4xl font-extrabold">
        <img src={logo} alt="" className="h-12 w-auto" />
        Lengthy Lemons
      </Link>
        <div className="flex items-center gap-4">
        <nav className="flex gap-4">
          <Link to="/" className="rounded px-3 py-1 text-lg font-bold transition-colors hover:bg-[#353963] hover:text-[#FFE322]">Home</Link>
        </nav>
      </div>
      </div>
    </header>

    <main className="mx-auto w-full max-w-5xl flex-1 p-4">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies/:id" element={<Details />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>

    <footer className="bg-[#AFD281] p-4 text-center text-sm text-[#000000]">
      © 2026 Lengthy Lemons
    </footer>
  </div>
)
}

export default App