import CarGrid from '../../components/marketplace/CarGrid'
import { DUMMY_CARS } from '../../data/cars'

export default function Marketplace() {
  return (
    <div className="min-h-screen p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Available Vehicles</h1>
        <p className="text-gray-400">Browse our vetted selection from verified sellers.</p>
      </div>

      <CarGrid cars={DUMMY_CARS} />
    </div>
  )
}