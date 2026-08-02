import { useParams } from 'react-router-dom'
import { DUMMY_CARS } from '../../data/cars'
import { Link } from 'react-router-dom'

export default function VehicleDetails() {
  const { id } = useParams<{ id: string }>()
  const car = DUMMY_CARS.find(c => c.id === id)

  if (!car) {
    return (
      <div className="min-h-screen p-8 flex items-center justify-center">
        <h1 className="text-red-500 text-2xl">Vehicle not found</h1>
      </div>
    )
  }

  const formattedPrice = new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(car.price)

  return (
    <div className="min-h-screen bg-[#0f1b2e] text-white p-4 sm:p-8">
      <Link to="/marketplace" className="mb-4 sm:mb-6 inline-block text-[#d4af37] hover:text-white">
        &larr; Back to Marketplace
      </Link>

      <div className="max-w-4xl mx-auto space-y-6 sm:grid sm:grid-cols-1 sm:lg:grid-cols-2 sm:gap-8">
        {/* Image */}
        <div className="relative h-[300px] sm:h-[400px] lg:h-[500px]">
          <img
            src={car.imageUrl}
            alt={`${car.year} ${car.make} ${car.model}`}
            className="w-full h-full object-cover rounded-lg shadow-xl"
          />
          <div className="absolute top-4 left-4 bg-[#0f1b2e]/80 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-bold border border-gray-700">
            {car.year}
          </div>
        </div>

        {/* Details */}
        <div className="space-y-5">
          <h1 className="text-3xl md:text-4xl font-bold">{car.make} {car.model}</h1>
          <p className="text-xl text-[#d4af37]">{formattedPrice}</p>

          <div className="space-y-4 text-gray-300">
            <div className="flex items-center gap-4">
              <span className="w-20">Year:</span>
              <span>{car.year}</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="w-20">Mileage:</span>
              <span>{car.mileage}</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="w-20">Seller:</span>
              <span className="flex items-center gap-2">
                <div className="h-6 w-6 rounded-full bg-[#d4af37] flex items-center justify-center text-[#0f1b2e] font-bold text-xs">
                  {car.sellerName?.charAt(0).toUpperCase()}
                </div>
                <span>{car.sellerName}</span>
              </span>
            </div>
          </div>

          {/* Additional details - can be extended */}
          <div className="border-t border-gray-800 pt-5">
            <h2 className="text-lg font-semibold mb-4">Vehicle Overview</h2>
            <p className="text-gray-400">
              This {car.year} {car.make} {car.model} offers a blend of performance, luxury, and reliability.
              With {car.mileage} on the odometer, this vehicle has been carefully maintained by {car.sellerName}.
            </p>
          </div>

          <div className="mt-6 sm:mt-8">
            <Link
              to="/marketplace"
              className="w-full inline-block bg-[#d4af37] text-[#0f1b2e] px-5 py-3 rounded-lg font-medium text-center hover:bg-[#b8860b] transition-colors"
            >
              Browse More Vehicles
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}