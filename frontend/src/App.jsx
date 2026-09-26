import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import Analysis from './pages/Analysis'
import Demo from './pages/Demo'
import About from './pages/About'
import Models from './pages/Models'
import AuthPage from './pages/Auth'
import { hasPrototypeSession } from './services/auth'

export default function App() {
  const location = useLocation()
  const { pathname } = location
  const isAuthPage = pathname === '/login' || pathname === '/signup'
  const isAuthenticated = hasPrototypeSession()

  if (!isAuthPage && !isAuthenticated) return <Navigate to="/login" state={{ from: location }} replace />
  if (isAuthPage && isAuthenticated) return <Navigate to="/" replace />

  return (
    <div className={`min-h-screen ${isAuthPage ? '' : 'flex flex-col md:flex-row'}`}>
      {!isAuthPage && <Navbar />}
      <main className="min-w-0 flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/analysis" element={<Analysis />} />
          <Route path="/demo" element={<Demo />} />
          <Route path="/about" element={<About />} />
          <Route path="/models" element={<Models />} />
          <Route path="/login" element={<AuthPage />} />
          <Route path="/signup" element={<AuthPage />} />
        </Routes>
      </main>
    </div>
  )
}
