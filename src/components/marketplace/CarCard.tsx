import { Link } from 'react-router-dom'

interface CarCardProps {
  id: string
  make: string
  model: string
  year: number
  price: number
  mileage: string
  imageUrl: string
  sellerName?: string // Marked as optional just in case it's ever missing
}

export default function CarCard({ id, make, model, year, price, mileage, imageUrl, sellerName }: CarCardProps) {
  // Format the price cleanly (e.g., ₦85,000,000)
  const formattedPrice = new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(price)

  // Safe fallback for seller name
  const safeSellerName = sellerName || 'Unknown Seller'
  const sellerInitial = safeSellerName.charAt(0).toUpperCase()

  return (
    <div className="bg-[#1a2b4c] rounded-xl overflow-hidden border border-gray-800 shadow-lg hover:shadow-[#d4af37]/10 transition-all duration-300 hover:-translate-y-1 flex flex-col">
      {/* Image Container */}
      <div className="relative h-48 bg-gray-900">
        <img 
          src={imageUrl} 
          alt={`${year} ${make} ${model}`} 
          className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity"
        />
        <div className="absolute top-3 left-3 bg-[#0f1b2e]/80 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-bold border border-gray-700">
          {year}
        </div>
      </div>

      {/* Content Container */}
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-white">
            {make} {model}
          </h3>
        </div>

        <p className="text-gray-400 text-sm mb-4">{mileage} • Automatic</p>

        {/* Seller Info Section (Crash-Proof) */}
        <div className="flex items-center gap-2 mb-4 p-2 bg-[#0f1b2e] rounded-lg border border-gray-800">
          <div className="h-6 w-6 rounded-full bg-[#d4af37] flex items-center justify-center text-[#0f1b2e] font-bold text-xs">
            {sellerInitial}
          </div>
          <span className="text-xs text-gray-300 font-medium tracking-wide">
            Listed by <span className="text-white">{safeSellerName}</span>
          </span>
        </div>

        {/* Price & Action Button */}
        <div className="mt-auto flex justify-between items-center pt-4 border-t border-gray-800">
          <span className="text-xl font-bold text-[#d4af37]">{formattedPrice}</span>
          <Link 
            to={`/marketplace/${id}`}
            className="text-sm font-semibold text-white hover:text-[#d4af37] transition-colors"
          >
            View Details &rarr;
          </Link>
        </div>
      </div>
    </div>
  )
}