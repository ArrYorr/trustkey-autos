import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Home from './pages/Home'
import Marketplace from './pages/marketplace/Marketplace'
import Login from './pages/auth/Login'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#0f1b2e]">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App