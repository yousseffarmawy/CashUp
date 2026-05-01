import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import GlassMorphism from '../components/GlassMorphism'
import TextGradient from '../components/TextGradient'

function AnimatedCounter({ end, duration = 2 }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let start = 0
    const increment = end / (duration * 60)
    const interval = setInterval(() => {
      start += increment
      if (start >= end) {
        setCount(end)
        clearInterval(interval)
      } else {
        setCount(Math.floor(start))
      }
    }, 1000 / 60)

    return () => clearInterval(interval)
  }, [end, duration])

  return <span>{count.toLocaleString()}</span>
}

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' }
    }
  }

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 py-20">
        {/* Background Blob */}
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
            opacity: [0.3, 0.2, 0.3]
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />

        <motion.div
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-400/15 rounded-full blur-3xl"
          animate={{
            y: [100, 0, 100],
            opacity: [0.2, 0.3, 0.2]
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />

        <motion.div
          className="relative z-10 max-w-4xl mx-auto text-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-6xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight"
          >
            Find Cash <br />
            <TextGradient>Faster in Nasr City</TextGradient>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto"
          >
            Real-Time ATM Intelligence Across Egypt
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col md:flex-row justify-center items-center gap-4"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/atm-search"
                className="px-8 py-4 bg-gradient-to-r from-emerald-400 to-emerald-600 text-black font-bold rounded-2xl button-glow inline-block"
              >
                Explore ATMs
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/subscription"
                className="px-8 py-4 border-2 border-emerald-400 text-emerald-400 font-bold rounded-2xl hover:bg-emerald-400/10 transition-all duration-300 inline-block"
              >
                Subscribe Now
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            className="text-4xl md:text-5xl font-black text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <TextGradient>Why Choose CashUp?</TextGradient>
          </motion.h2>

          <motion.div
            className="grid md:grid-cols-2 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { icon: '📍', title: 'Real-Time ATM Status', desc: 'Get live updates on ATM availability and cash levels instantly' },
              { icon: '🔍', title: 'Smart Geo ATM Detection', desc: 'Find the nearest ATM based on your location automatically' },
              { icon: '⏱️', title: 'Queue Reduction Intelligence', desc: 'Avoid lengthy queues with smart wait time predictions' },
              { icon: '🏦', title: 'Bank Integration Ready', desc: 'Connected with major Egyptian banks for comprehensive coverage' }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
              >
                <GlassMorphism className="h-full p-8 hover:scale-105 transition-all duration-300">
                  <div className="text-5xl mb-4">{feature.icon}</div>
                  <h3 className="text-2xl font-bold mb-3 text-emerald-400">{feature.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
                </GlassMorphism>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 relative">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="grid md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { number: 25705, label: 'ATMs Coverage', suffix: '+' },
              { number: 80, label: 'Internet Usage', suffix: '%' },
              { number: 6786, label: 'NBE Machines', suffix: '' }
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
              >
                <GlassMorphism className="p-8 text-center neon-border-glow">
                  <div className="text-5xl md:text-6xl font-black text-emerald-400 mb-2">
                    <AnimatedCounter end={stat.number} />
                    {stat.suffix}
                  </div>
                  <p className="text-gray-400 text-lg">{stat.label}</p>
                </GlassMorphism>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 relative">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl font-black mb-8">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join thousands of users finding ATMs faster with CashUp's intelligent platform.
          </p>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              to="/subscription"
              className="px-10 py-4 bg-gradient-to-r from-emerald-400 to-emerald-600 text-black font-bold rounded-2xl button-glow inline-block text-lg"
            >
              Start Your Free Trial
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </div>
  )
}
