import CarCard from '../../components/marketplace/CarCard'
import { DUMMY_CARS } from '../../data/cars'
import { useState, useMemo } from 'react'

export default function Marketplace() {
  const [filters, setFilters] = useState({ make: '', model: '', maxPrice: '' })

  const filteredCars = useMemo(() => {
    return DUMMY_CARS.filter(car => {
      const matchesMake = filters.make ? car.make.toLowerCase().includes(filters.make.toLowerCase()) : true
      const matchesModel = filters.model ? car.model.toLowerCase().includes(filters.model.toLowerCase()) : true
      const matchesPrice = filters.maxPrice
        ? car.price <= parseFloat(filters.maxPrice)
        : true
      return matchesMake && matchesModel && matchesPrice
    })
  }, [filters])

  // Get unique makes and models for filters
  const makes = useMemo(() => [...new Set(DUMMY_CARS.map(c => c.make))], [])
  const models = useMemo(() => [...new Set(DUMMY_CARS.map(c => c.model))], [])

  return (
    <div className="min-h-screen p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Available Vehicles</h1>
        <p className="text-gray-400">Browse our vetted selection from verified sellers.</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full sm:w-64 flex-shrink-0 space-y-6">
          <div className="space-y-4">
            <label className="block text-sm font-medium text-gray-300">Make</label>
            <select
              value={filters.make}
              onChange={(e) => setFilters(prev => ({ ...prev, make: e.target.value }))}
              className="w-full px-4 py-2 bg-[#1a2b4c] border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
            >
              <option value="">All Makes</option>
              {makes.map(make => (
                <option key={make} value={make}>{make}</option>
              ))}
            </select>
          </div>

          <div className="space-y-4">
            <label className="block text-sm font-medium text-gray-300">Model</label>
            <select
              value={filters.model}
              onChange={(e) => setFilters(prev => ({ ...prev, model: e.target.value }))}
              className="w-full px-4 py-2 bg-[#1a2b4c] border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
            >
              <option value="">All Models</option>
              {models.map(model => (
                <option key={model} value={model}>{model}</option>
              ))}
            </select>
          </div>

          <div className="space-y-4">
            <label className="block text-sm font-medium text-gray-300">Max Price (₦)</label>
            <input
              type="number"
              placeholder="e.g., 100000000"
              value={filters.maxPrice}
              onChange={(e) => setFilters(prev => ({ ...prev, maxPrice: e.target.value }))}
              className="w-full px-4 py-2 bg-[#1a2b4c] border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
            />
          </div>
        </aside>

        {/* Car Grid */}
        <div className="flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCars.map(car => (
              <CarCard
                key={car.id}
                id={car.id}
                make={car.make}
                model={car.model}
                year={car.year}
                price={car.price}
                mileage={car.mileage}
                imageUrl={car.imageUrl}
                sellerName={car.sellerName}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}