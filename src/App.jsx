import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Features from './pages/Features'
import MapGlobal from './pages/MapGlobal'
import Privacy from './pages/Privacy'
import Contact from './pages/Contact'

export default function App(){
  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white shadow sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold text-sky-600">AIR</Link>
          <div className="hidden md:flex gap-6">
            <Link to="/features" className="hover:text-sky-600">Funciones</Link>
            <Link to="/map" className="hover:text-sky-600">Mapa Global</Link>
            <Link to="/privacy" className="hover:text-sky-600">Privacidad</Link>
            <Link to="/contact" className="hover:text-sky-600">Contacto</Link>
          </div>
          <div className="md:hidden">☰</div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/features" element={<Features />} />
          <Route path="/map" element={<MapGlobal />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <footer className="text-center py-8 text-sm text-slate-600">
        © 2025 AIR — Adaptive Intelligent Respiratory
      </footer>
    </div>
  )
}
