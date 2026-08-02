import CarCard from './CarCard'

interface CarGridProps {
  cars: Array<{
    id: string
    make: string
    model: string
    year: number
    price: number
    mileage: string
    imageUrl: string
    sellerName?: string
  }>
}

export default function CarGrid({ cars }: CarGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4 sm:p-8">
      {cars.map((car) => (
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
  )
}