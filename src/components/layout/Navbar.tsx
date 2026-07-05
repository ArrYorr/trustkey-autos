import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="bg-[#0f1b2e] border-b border-gray-800 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Brand Identity */}
        <Link to="/" className="flex flex-col">
          <span className="text-xl font-bold text-white tracking-wide">
            TrustKey <span className="text-[#d4af37]">Autos</span>
          </span>
          <span className="text-[9px] text-[#d4af37] tracking-[3px] font-semibold uppercase">
            Driven By Trust
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-8">
          <Link 
            to="/marketplace" 
            className="text-gray-300 hover:text-[#d4af37] transition-colors font-medium text-sm"
          >
            Browse Cars
          </Link>
          <Link 
            to="/login" 
            className="bg-transparent border border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37] hover:text-[#0f1b2e] px-4 py-2 rounded-lg text-sm font-semibold transition-all"
          >
            Sign In
          </Link>
        </div>
      </div>
    </nav>
  )
}