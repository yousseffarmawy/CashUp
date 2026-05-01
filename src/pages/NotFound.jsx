import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import TextGradient from '../components/TextGradient'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center relative overflow-hidden px-4">
      {/* Background Elements */}
      <motion.div
        className="absolute inset-0 opacity-30"
        animate={{
          background: [
            'radial-gradient(circle at 20% 50%, rgba(16, 185, 129, 0.3) 0%, transparent 50%)',
            'radial-gradient(circle at 80% 50%, rgba(16, 185, 129, 0.3) 0%, transparent 50%)',
            'radial-gradient(circle at 20% 50%, rgba(16, 185, 129, 0.3) 0%, transparent 50%)'
          ]
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <motion.div
        className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl"
        animate={{
          y: [0, 100, 0],
          x: [0, 50, 0],
          opacity: [0.3, 0.2, 0.3]
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <motion.div
        className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-400/15 rounded-full blur-3xl"
        animate={{
          y: [100, 0, 100],
          x: [-50, 0, -50],
          opacity: [0.2, 0.3, 0.2]
        }}
        transition={{ duration: 12, repeat: Infinity }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 text-center max-w-2xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* 404 Number */}
        <motion.div
          className="text-9xl md:text-10xl font-black mb-4"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.8, 1, 0.8]
          }}
          transition={{
            duration: 4,
            repeat: Infinity
          }}
        >
          <TextGradient>404</TextGradient>
        </motion.div>

        {/* Floating ATM Icon */}
        <motion.div
          className="text-6xl mb-8 inline-block"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, -5, 0]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            repeatType: 'reverse'
          }}
        >
          🏧
        </motion.div>

        {/* Heading */}
        <motion.h1
          className="text-5xl md:text-6xl font-black mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          ATM Not Found
        </motion.h1>

        {/* Subheading */}
        <motion.p
          className="text-xl md:text-2xl text-gray-300 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Just like a missing ATM, this page doesn't exist. Let's get you back on track.
        </motion.p>

        {/* Help Text */}
        <motion.div
          className="mb-12 space-y-3 text-gray-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <p>The page you're looking for has vanished like cash in a Sunday rush.</p>
          <p>But don't worry, we can help you find your way.</p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col md:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              to="/"
              className="px-8 py-4 bg-gradient-to-r from-emerald-400 to-emerald-600 text-black font-bold rounded-2xl button-glow inline-block text-lg"
            >
              Go Home
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              to="/atm-search"
              className="px-8 py-4 border-2 border-emerald-400 text-emerald-400 font-bold rounded-2xl hover:bg-emerald-400/10 transition-all inline-block text-lg"
            >
              Find ATMs
            </Link>
          </motion.div>
        </motion.div>

        {/* Searchbar Suggestion */}
        <motion.div
          className="mt-12 inline-block"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="glass-morphism p-6 rounded-xl border-2 border-emerald-500/30 max-w-md">
            <p className="text-sm text-gray-400 mb-3">Quick Links:</p>
            <div className="grid grid-cols-2 gap-2">
              <Link to="/" className="text-emerald-400 text-sm hover:text-emerald-300 transition-colors">Home</Link>
              <Link to="/atm-search" className="text-emerald-400 text-sm hover:text-emerald-300 transition-colors">ATM Search</Link>
              <Link to="/about" className="text-emerald-400 text-sm hover:text-emerald-300 transition-colors">About</Link>
              <Link to="/subscription" className="text-emerald-400 text-sm hover:text-emerald-300 transition-colors">Pricing</Link>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Floating Elements */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-emerald-400 rounded-full opacity-40"
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight
          }}
          animate={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            opacity: [0.4, 0.1, 0.4]
          }}
          transition={{
            duration: 5 + Math.random() * 3,
            repeat: Infinity,
            repeatType: 'reverse'
          }}
        />
      ))}
    </div>
  )
}
