import { useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { AuthContext } from '../context/AuthContext'
import GlassMorphism from '../components/GlassMorphism'

export default function Login() {
  const navigate = useNavigate()
  const { login, isLoading } = useContext(AuthContext)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!email || !password) {
      setError('Please fill in all fields')
      return
    }

    const success = await login(email, password)
    if (success) {
      navigate('/dashboard')
    } else {
      setError('Login failed. Please try again.')
    }
  }

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center relative overflow-hidden px-4">
      {/* Left side - Gradient Art */}
      <motion.div
        className="hidden lg:block absolute left-0 top-0 w-1/2 h-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="relative w-full h-full overflow-hidden">
          {/* Animated Gradient Background */}
          <motion.div
            className="absolute inset-0"
            animate={{
              background: [
                'linear-gradient(135deg, #10b981 0%, #059669 50%, #047857 100%)',
                'linear-gradient(135deg, #06b6d4 0%, #10b981 50%, #059669 100%)',
                'linear-gradient(135deg, #10b981 0%, #059669 50%, #047857 100%)'
              ]
            }}
            transition={{ duration: 8, repeat: Infinity }}
          />

          {/* Neon Circles */}
          <motion.div
            className="absolute top-20 left-10 w-40 h-40 rounded-full opacity-40"
            style={{ background: 'rgba(16, 185, 129, 0.5)' }}
            animate={{
              scale: [1, 1.2, 1],
              x: [0, 50, 0],
              y: [0, 30, 0]
            }}
            transition={{ duration: 6, repeat: Infinity }}
          />

          <motion.div
            className="absolute bottom-20 right-10 w-56 h-56 rounded-full opacity-30"
            style={{ background: 'rgba(6, 182, 212, 0.4)' }}
            animate={{
              scale: [1, 0.8, 1],
              x: [0, -50, 0],
              y: [0, -30, 0]
            }}
            transition={{ duration: 8, repeat: Infinity }}
          />

          {/* Text */}
         <div className="absolute inset-y-0 left-0 flex flex-col justify-center items-start text-white pl-8 z-10">

  <motion.h2
    className="text-5xl font-black mb-6 text-left"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay: 0.2 }}
  >
    Welcome Back
  </motion.h2>

  <motion.p
    className="text-xl text-white/80 text-left max-w-sm"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay: 0.4 }}
  >
    Access your real-time ATM intelligence dashboard and manage your account settings
  </motion.p>

</div>
        </div>
      </motion.div>

      {/* Right side - Login Form */}
      <motion.div
        className="w-full lg:w-1/2 flex items-center justify-center p-6 z-20"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <GlassMorphism className="w-full max-w-md p-10 border-2 border-emerald-400 shadow-neon-glow">
          {/* Header */}
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-4xl mb-3">💳</div>
            <h1 className="text-3xl font-black mb-2 gradient-text">CashUp</h1>
            <p className="text-gray-400">Sign in to your account</p>
          </motion.div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <label className="block text-sm font-semibold text-gray-300 mb-2">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 bg-black/50 border border-emerald-500/30 rounded-lg text-white placeholder-gray-500 focus:border-emerald-400 focus:outline-none transition-all duration-300"
                />
                <motion.div
                  className="absolute inset-0 rounded-lg pointer-events-none"
                  animate={{
                    boxShadow: email ? '0 0 20px rgba(16, 185, 129, 0.3)' : '0 0 0px rgba(16, 185, 129, 0)'
                  }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </motion.div>

            {/* Password Field */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <label className="block text-sm font-semibold text-gray-300 mb-2">Password</label>
              <div className="relative">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 bg-black/50 border border-emerald-500/30 rounded-lg text-white placeholder-gray-500 focus:border-emerald-400 focus:outline-none transition-all duration-300"
                />
                <motion.div
                  className="absolute inset-0 rounded-lg pointer-events-none"
                  animate={{
                    boxShadow: password ? '0 0 20px rgba(16, 185, 129, 0.3)' : '0 0 0px rgba(16, 185, 129, 0)'
                  }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </motion.div>

            {/* Error Message */}
            {error && (
              <motion.div
                className="p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-400 text-sm"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {error}
              </motion.div>
            )}

            {/* Remember & Forgot */}
            <motion.div
              className="flex justify-between items-center text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <label className="flex items-center cursor-pointer group">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-emerald-500 accent-emerald-500"
                />
                <span className="ml-2 text-gray-400 group-hover:text-emerald-400 transition-colors">Remember me</span>
              </label>
              <a href="#" className="text-emerald-400 hover:text-emerald-300 transition-colors">
                Forgot password?
              </a>
            </motion.div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={isLoading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full px-6 py-3 bg-gradient-to-r from-emerald-400 to-emerald-600 text-black font-bold rounded-lg button-glow disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {isLoading ? (
                <motion.span animate={{ opacity: [1, 0.5, 1] }} transition={{ duration: 1.5, repeat: Infinity }}>
                  Signing in...
                </motion.span>
              ) : (
                'Sign In'
              )}
            </motion.button>
          </form>

          {/* Demo Credentials */}
          <motion.div
            className="mt-6 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <p className="text-xs font-semibold text-emerald-400 mb-2">Demo Credentials:</p>
            <p className="text-xs text-gray-400">Email: demo@cashup.com</p>
            <p className="text-xs text-gray-400">Password: demo1234</p>
          </motion.div>

          {/* Sign Up Link */}
          <motion.p
            className="text-center text-gray-400 text-sm mt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            Don't have an account?{' '}
            <Link to="/subscription" className="text-emerald-400 font-semibold hover:text-emerald-300 transition-colors">
              Get Started
            </Link>
          </motion.p>
        </GlassMorphism>
      </motion.div>
    </div>
  )
}
