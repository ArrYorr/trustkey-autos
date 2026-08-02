import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="bg-[#0f1b2e] border-b border-gray-800 px-4 sm:px-6 py-3">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center sm:justify-between">
        {/* Brand Identity */}
        <Link to="/" className="flex flex-col items-center mb-3 sm:mb-0">
          <span className="text-xl font-bold text-white tracking-wide">
            TrustKey <span className="text-[#d4af37]">Autos</span>
          </span>
          <span className="text-[9px] text-[#d4af37] tracking-[3px] font-semibold uppercase">
            Driven By Trust
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
          <Link
            to="/marketplace"
            className="text-gray-300 hover:text-[#d4af37] transition-colors font-medium text-sm"
          >
            Browse Cars
          </Link>
          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="bg-transparent border border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37] hover:text-[#0f1b2e] px-3 py-2 rounded-lg text-sm font-semibold transition-all"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="bg-transparent border border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37] hover:text-[#0f1b2e] px-3 py-2 rounded-lg text-sm font-semibold transition-all"
            >
              Sign Up
            </Link>
          </div>
          {/* Mobile menu button */}
          <div className="flex items-center space-x-2 ml-auto">
            <button
              className="p-2 rounded-md hover:bg-[#1a2b4c]/50"
              aria-label="Open user menu"
            >
              {/* User icon would go here */}
              <svg className="h-5 w-5 text-gray-400 hover:text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}