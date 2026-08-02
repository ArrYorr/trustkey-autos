import CarGrid from '../components/marketplace/CarGrid'
import { DUMMY_CARS } from '../data/cars'

export default function Home() {
  return (
    <div className="min-h-screen">
      <CarGrid cars={DUMMY_CARS} />
    </div>
  )
}