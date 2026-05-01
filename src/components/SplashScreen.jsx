import { motion } from 'framer-motion'

export default function SplashScreen() {
  return (
    <div className="overflow-hidden">
      {/* Background */}
      <div className="fixed inset-0 bg-black">
        {/* Neon Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black"></div>
        
        {/* Radial Glow Center */}
        <div className="absolute inset-0 bg-radial-gradient pointer-events-none"
          style={{
            background: 'radial-gradient(circle at center, rgba(16, 185, 129, 0.15) 0%, transparent 70%)'
          }}>
        </div>

        {/* Animated Particles */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-emerald-500 rounded-full opacity-60"
            initial={{ x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight }}
            animate={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: [0.6, 0.1, 0.6]
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              repeatType: 'reverse'
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="fixed inset-0 flex items-center justify-center z-50">
        <div className="text-center">
          {/* Logo Container with Glow */}
          <motion.div
            className="relative w-24 h-24 mx-auto mb-8"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              duration: 0.8,
              ease: 'easeOut'
            }}
          >
            {/* Outer Glow Rings */}
            <motion.div
              className="absolute inset-0 border-2 border-emerald-500/50 rounded-2xl"
              animate={{
                boxShadow: [
                  '0 0 20px rgba(16, 185, 129, 0.4)',
                  '0 0 60px rgba(16, 185, 129, 0.8)',
                  '0 0 20px rgba(16, 185, 129, 0.4)'
                ]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: 'reverse'
              }}
            />

            {/* Logo Inner */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                className="text-4xl font-black text-emerald-400 tracking-wider"
                animate={{
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  repeatType: 'reverse'
                }}
              >
                💳
              </motion.div>
            </div>

            {/* Shine Sweep */}
            <motion.div
              className="absolute inset-0 rounded-2xl overflow-hidden"
              initial={{ left: '-100%' }}
              animate={{ left: '100%' }}
              transition={{
                duration: 2,
                ease: 'easeInOut'
              }}
            >
              <div className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white to-transparent opacity-30"></div>
            </motion.div>
          </motion.div>

          {/* Text */}
          <motion.h1
            className="text-5xl font-black mb-2 gradient-text"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.3,
              ease: 'easeOut'
            }}
          >
            CashUp
          </motion.h1>

          <motion.p
            className="text-emerald-400 text-lg font-light tracking-widest"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.5,
              ease: 'easeOut'
            }}
          >
            Real-Time ATM Intelligence
          </motion.p>

          {/* Loading Bar */}
          <motion.div
            className="mt-12 w-48 h-1 bg-gray-800 rounded-full overflow-hidden mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <motion.div
              className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{
                duration: 2.5,
                ease: 'easeInOut'
              }}
            />
          </motion.div>
        </div>
      </div>
    </div>
  )
}
