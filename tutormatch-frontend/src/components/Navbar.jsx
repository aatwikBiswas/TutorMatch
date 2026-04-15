import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/70 backdrop-blur-md shadow-sm border-b border-white/30 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <span className="text-2xl transition-transform duration-300 group-hover:rotate-12 inline-block">🎓</span>
          <span className="text-lg font-semibold text-indigo-600 tracking-tight">TutorMatch</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            to="/"
            className={`text-sm font-medium transition-colors duration-200 hover:text-indigo-600 ${
              location.pathname === '/' ? 'text-indigo-600' : 'text-gray-500'
            }`}
          >
            Home
          </Link>
          <Link
            to="/search"
            className={`text-sm font-medium transition-colors duration-200 hover:text-indigo-600 ${
              location.pathname === '/search' ? 'text-indigo-600' : 'text-gray-500'
            }`}
          >
            Find Tutors
          </Link>
          <a
            href="#how-it-works"
            className="text-sm font-medium text-gray-500 hover:text-indigo-600 transition-colors duration-200"
          >
            How it works
          </a>
        </div>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/login"
            className="text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-colors duration-200"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="text-sm font-medium bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-xl transition-all duration-200 active:scale-95"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2"
        >
          <span className={`block w-6 h-0.5 bg-gray-600 transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-gray-600 transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-gray-600 transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>

      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          menuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-white px-6 py-4 flex flex-col gap-4 shadow-md">
          <Link to="/" className="text-sm font-medium text-gray-600 hover:text-indigo-600" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/search" className="text-sm font-medium text-gray-600 hover:text-indigo-600" onClick={() => setMenuOpen(false)}>Find Tutors</Link>
          <a href="#how-it-works" className="text-sm font-medium text-gray-600 hover:text-indigo-600" onClick={() => setMenuOpen(false)}>How it works</a>
          <hr className="border-gray-100" />
          <Link to="/login" className="text-sm font-medium text-indigo-600" onClick={() => setMenuOpen(false)}>Login</Link>
          <Link to="/signup" className="text-sm font-medium bg-indigo-600 text-white px-4 py-2 rounded-xl text-center" onClick={() => setMenuOpen(false)}>Get Started</Link>
        </div>
      </div>

    </nav>
  )
}

export default Navbar