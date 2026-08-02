import { NavLink } from 'react-router-dom';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#0f1b2e] text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
        <div className="space-y-6">
          <div className="bg-[#1a2b4c]/50 border border-[#d4af37]/30 rounded-lg p-6">
            <h2 className="text-xl font-bold mb-4">Welcome to TrustKey Autos Dashboard</h2>
            <p className="text-gray-300">
              Manage your vehicle listings and sales from this secure dashboard.
            </p>
          </div>

          <div className="space-y-4">
            <NavLink
              to="/dashboard/add"
              className="w-full bg-[#d4af37] text-[#0f1b2e] px-6 py-3 rounded-lg font-medium hover:bg-[#b8860b] transition-colors"
            >
              Add New Vehicle
            </NavLink>

            <NavLink
              to="/marketplace"
              className="w-full bg-[#1a2b4c] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#1a2b4c]/80 transition-colors border border-[#d4af37]/50"
            >
              Browse Marketplace
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
}