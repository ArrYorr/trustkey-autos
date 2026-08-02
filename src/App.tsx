import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Home from './pages/Home'
import Marketplace from './pages/marketplace/Marketplace'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import VehicleDetails from './pages/marketplace/VehicleDetails'
import Dashboard from './pages/dashboard'
import AddVehicle from './pages/dashboard/AddVehicle'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#0f1b2e]">
        <Navbar />
        <Routes>
          <Route path="/" element={<Navigate to="/marketplace" replace />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/marketplace/:id" element={<VehicleDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard/add" element={<AddVehicle />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App