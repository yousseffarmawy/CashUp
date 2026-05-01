import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import SplashScreen from './components/SplashScreen'
import CursorGlow from './components/CursorGlow'
import ScrollProgress from './components/ScrollProgress'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import ATMSearch from './pages/ATMSearch'
import Login from './pages/Login'
import Subscription from './pages/Subscription'
import Payment from './pages/Payment'
import Dashboard from './pages/Dashboard'
import About from './pages/About'
import NotFound from './pages/NotFound'
import { useState, useEffect } from 'react'

function App() {
  const [showSplash, setShowSplash] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false)
    }, 3500)

    return () => clearTimeout(timer)
  }, [])

  if (showSplash) {
    return <SplashScreen />
  }

  return (
    <AuthProvider>
      <Router>
        <CursorGlow />
        <ScrollProgress />
        <Routes>
          <Route path="/" element={<MainLayout><Home /></MainLayout>} />
          <Route path="/atm-search" element={<MainLayout><ATMSearch /></MainLayout>} />
          <Route path="/login" element={<Login />} />
          <Route path="/subscription" element={<MainLayout><Subscription /></MainLayout>} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/about" element={<MainLayout><About /></MainLayout>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App
