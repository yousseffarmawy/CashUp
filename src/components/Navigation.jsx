import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useState } from 'react'

export default function Navigation() {
  const location = useLocation()
  const [isOpen, setIsOpen] = useState(false)

  const links = [
    { path: '/', label: 'Home' },
    { path: '/atm-search', label: 'ATM Search' },
    { path: '/about', label: 'About' },
    { path: '/subscription', label: 'Pricing' },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 backdrop-blur-xl bg-black/80 border-b border-emerald-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="relative">
              <div className="text-2xl font-black text-emerald-400 group-hover:drop-shadow-lg transition-all duration-300">
                💳
              </div>
            </div>
            <span className="text-xl font-black gradient-text">CashUp</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="relative group"
              >
                <span className={`text-sm font-semibold transition-colors duration-300 ${
                  location.pathname === link.path
                    ? 'text-emerald-400'
                    : 'text-gray-300 hover:text-emerald-400'
                }`}>
                  {link.label}
                </span>
                {location.pathname === link.path && (
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-400"
                    layoutId="navbar-underline"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              to="/login"
              className="px-4 py-2 text-sm font-semibold text-emerald-400 hover:text-emerald-300 transition-colors duration-300"
            >
              Login
            </Link>
            <Link
              to="/subscription"
              className="px-6 py-2 bg-gradient-to-r from-emerald-400 to-emerald-600 text-black font-bold rounded-lg hover:shadow-neon-glow transition-all duration-300 hover:scale-105"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-emerald-400 hover:text-emerald-300"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            className="md:hidden pb-4 space-y-2"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block px-4 py-2 rounded-lg transition-colors duration-300 ${
                  location.pathname === link.path
                    ? 'bg-emerald-500/20 text-emerald-400'
                    : 'text-gray-300 hover:text-emerald-400'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex flex-col space-y-2 pt-2 border-t border-emerald-500/20">
              <Link
                to="/login"
                className="px-4 py-2 text-emerald-400 hover:text-emerald-300 text-center"
                onClick={() => setIsOpen(false)}
              >
                Login
              </Link>
              <Link
                to="/subscription"
                className="px-4 py-2 bg-gradient-to-r from-emerald-400 to-emerald-600 text-black font-bold rounded-lg text-center"
                onClick={() => setIsOpen(false)}
              >
                Get Started
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </nav>
  )
}
