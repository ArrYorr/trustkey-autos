// Supabase Integration Steps for TrustKey Autos

## 1. Environment Variables (.env file)
Create a `.env` file in your project root with:
```
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## 2. Database Schema
Run this SQL in your Supabase dashboard to create the vehicles table:
```sql
CREATE TABLE vehicles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  make TEXT NOT NULL,
  model TEXT NOT NULL,
  year INTEGER NOT NULL,
  price INTEGER NOT NULL, -- Stored as integer (amount in smallest currency unit, e.g., kobo for NGN)
  mileage TEXT NOT NULL,
  image_url TEXT NOT NULL,
  seller_name TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS (Row Level Security)
ALTER TABLE ENABLE ROW LEVEL SECURITY;

-- Create policies (adjust based on your auth needs)
CREATE POLICY "Anyone can view vehicles" ON vehicles FOR SELECT USING (true);
CREATE POLICY "Authenticated users can insert vehicles" ON vehicles FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Users can update own vehicles" ON vehicles FOR UPDATE USING (auth.uid() = user_id);
```

## 3. Updated Supabase Client (src/lib/supabase.ts)
```typescript
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
```

## 4. Replace DUMMY_CARS with Supabase Data in Marketplace.tsx

Replace the existing Marketplace component with this version:

```typescript
import CarCard from '../../components/marketplace/CarCard'
import { supabase } from '../../lib/supabase'
import { useState, useEffect, useMemo } from 'react'

export default function Marketplace() {
  const [vehicles, setVehicles] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [filters, setFilters] = useState({ make: '', model: '', maxPrice: '' })

  // Fetch vehicles from Supabase
  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        setLoading(true)
        const { data, error } = await supabase
          .from('vehicles')
          .select('*')
          .order('created_at', { ascending: false })

        if (error) throw error
        setVehicles(data || [])
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch vehicles')
        setVehicles([])
      } finally {
        setLoading(false)
      }
    }

    fetchVehicles()
  }, [])

  const filteredCars = useMemo(() => {
    return vehicles.filter(vehicle => {
      // Convert price from cents/minor units to full amount for comparison
      const priceInNaira = vehicle.price / 100 // Adjust based on how you store currency
      
      const matchesMake = filters.make 
        ? vehicle.make.toLowerCase().includes(filters.make.toLowerCase()) 
        : true
      const matchesModel = filters.model 
        ? vehicle.model.toLowerCase().includes(filters.model.toLowerCase()) 
        : true
      const matchesPrice = filters.maxPrice
        ? priceInNaira <= parseFloat(filters.maxPrice)
        : true
      
      return matchesMake && matchesModel && matchesPrice
    })
  }, [vehicles, filters])

  // Get unique makes and models for filters
  const makes = useMemo(() => [...new Set(vehicles.map(v => v.make))], [vehicles])
  const models = useMemo(() => [...new Set(vehicles.map(v => v.model))], [vehicles])

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  if (error) {
    return <div className="min-h-screen flex items-center justify-center text-red-400">{error}</div>
  }

  return (
    <div className="min-h-screen p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Available Vehicles</h1>
        <p className="text-gray-400">Browse our vetted selection from verified sellers.</p>
      </div>

      <div className="flex gap-8">
        {/* Sidebar Filters */}
        <aside className="w-64 flex-shrink-0 space-y-6">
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
            {filteredCars.length === 0 ? (
              <p className="col-span-3 text-center text-gray-400 py-12">No vehicles match your filters.</p>
            ) : (
              filteredCars.map(vehicle => (
                <CarCard
                  key={vehicle.id}
                  id={vehicle.id}
                  make={vehicle.make}
                  model={vehicle.model}
                  year={vehicle.year}
                  price={vehicle.price / 100} // Convert back to Naira for display
                  mileage={vehicle.mileage}
                  imageUrl={vehicle.image_url}
                  sellerName={vehicle.seller_name}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
```

## 5. Vehicle Details Page Supabase Integration
Update VehicleDetails.tsx to fetch from Supabase:

```typescript
import { useParams } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function VehicleDetails() {
  const { id } = useParams<{ id: string }>()
  const [vehicle, setVehicle] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchVehicle = async () => {
      try {
        setLoading(true)
        const { data, error } = await supabase
          .from('vehicles')
          .select('*')
          .eq('id', id)
          .single()

        if (error) throw error
        setVehicle(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load vehicle')
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchVehicle()
    }
  }, [id])

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  if (error) return <div className="min-h-screen flex items-center justify-center text-red-400">{error}</div>
  if (!vehicle) return <div className="min-h-screen flex items-center justify-center">Vehicle not found</div>

  const formattedPrice = new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0
  }).format(vehicle.price / 100) // Convert from stored format

  // Rest of the component remains the same, using vehicle.* instead of car.*
  // ... (existing JSX)
}
```

## 6. Add Vehicle Form Supabase Integration
Update AddVehicle.tsx submit handler:

```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  const validationResult = validate()
  if (validationResult !== true) {
    setErrors(validationResult as Record<string, string>)
    return
  }

  setIsSubmitting(true)
  try {
    const { error } = await supabase
      .from('vehicles')
      .insert({
        make: formData.make,
        model: formData.model,
        year: parseInt(formData.year),
        price: Math.round(parseFloat(formData.price) * 100), // Store as cents/minor units
        mileage: formData.mileage,
        image_url: formData.imageUrl,
        seller_name: formData.sellerName
      })

    if (error) throw error

    setSubmitSuccess(true)
    setTimeout(() => {
      navigate('/marketplace')
    }, 2000)
  } catch (err) {
    setError(err instanceof Error ? err.message : 'Failed to add vehicle')
    setIsSubmitting(false)
  }
}
```

## 7. Currency Handling Note
For Nigerian Naira (NGN), which uses Naira and Kobo (100 kobo = 1 naira = 1 naira):
- Store prices in kobo (integer) for precision
- Convert to naira for display by dividing by 100
- Format using `new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' })`

This implementation provides a production-ready Supabase backend for your TrustKey Autos marketplace!