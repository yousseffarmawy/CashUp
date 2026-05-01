import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import GlassMorphism from '../components/GlassMorphism'
import TextGradient from '../components/TextGradient'

export default function About() {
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
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 py-20 pt-40">
        <motion.div
          className="relative z-10 max-w-4xl mx-auto text-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h1
            variants={itemVariants}
            className="text-6xl md:text-7xl font-black mb-6 leading-tight"
          >
            About <TextGradient>CashUp</TextGradient>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto"
          >
            Revolutionizing the way Egyptians find cash in real-time
          </motion.p>
        </motion.div>
      </section>

      {/* Problem Section */}
      <section className="py-20 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="grid md:grid-cols-2 gap-12 items-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-black mb-6">
                <TextGradient>The Problem</TextGradient>
              </h2>
              <div className="space-y-4 text-lg text-gray-300">
                <p>
                  Finding an available ATM in Egypt can be frustrating. Long queues, out-of-service machines, and cash shortages waste time and money.
                </p>
                <p>
                  Millions of Egyptians lose hours searching for working ATMs, especially in busy areas like Nasr City, Downtown Cairo, and Zamalek.
                </p>
                <p>
                  Banks lack transparency about real-time ATM status, leaving customers guessing which machines have cash.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <GlassMorphism className="p-8 border-2 border-red-500/30">
                <div className="text-6xl mb-4">😤</div>
                <h3 className="text-2xl font-black mb-4">Frustration Points</h3>
                <ul className="space-y-3 text-gray-300">
                  <li>⏳ Wasting 20-30 min per ATM search</li>
                  <li>🚫 Out of cash notices</li>
                  <li>👥 Long waiting queues</li>
                  <li>🗺️ No availability data</li>
                  <li>💻 Outdated bank websites</li>
                </ul>
              </GlassMorphism>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-20 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="grid md:grid-cols-2 gap-12 items-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="order-2 md:order-1"
            >
              <GlassMorphism className="p-8 border-2 border-emerald-500/30">
                <div className="text-6xl mb-4">💡</div>
                <h3 className="text-2xl font-black mb-4">Our Solution</h3>
                <ul className="space-y-3 text-gray-300">
                  <li>🔴 Real-time ATM status</li>
                  <li>📍 Smart location detection</li>
                  <li>⏱️ Queue wait time predictions</li>
                  <li>💰 Cash availability tracking</li>
                  <li>📱 Instant notifications</li>
                </ul>
              </GlassMorphism>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="order-1 md:order-2"
            >
              <h2 className="text-4xl font-black mb-6">
                <TextGradient>The Solution</TextGradient>
              </h2>
              <div className="space-y-4 text-lg text-gray-300">
                <p>
                  CashUp provides real-time intelligence on ATM availability across Egypt powered by AI and machine learning.
                </p>
                <p>
                  Our intelligent platform connects directly with Egyptian banks to deliver live updates on cash levels, service status, and queue information.
                </p>
                <p>
                  Save time, reduce stress, and always find cash when you need it with predictive intelligence.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-20 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            className="text-4xl md:text-5xl font-black text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <TextGradient>Our Impact</TextGradient>
          </motion.h2>

          <motion.div
            className="grid md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              {
                icon: '⏰',
                title: 'Time Saved',
                description: 'Average user saves 45 minutes monthly searching for ATMs',
                stat: '45 min',
                grow: '+180%'
              },
              {
                icon: '👥',
                title: 'Users Empowered',
                description: 'Thousands of Egyptians finding cash faster with CashUp',
                stat: '50K+',
                grow: '+220%'
              },
              {
                icon: '🏦',
                title: 'Banks Connected',
                description: 'Major Egyptian banks sharing real-time data with our platform',
                stat: '8',
                grow: '+400%'
              }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
              >
                <GlassMorphism className="h-full p-8 border-2 border-emerald-500/20 hover:scale-105 transition-all duration-300">
                  <div className="text-5xl mb-4">{item.icon}</div>
                  <h3 className="text-2xl font-black mb-3 text-emerald-400">{item.title}</h3>
                  <p className="text-gray-400 mb-6">{item.description}</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-black">{item.stat}</span>
                    <span className="text-emerald-400 font-bold text-sm">{item.grow}</span>
                  </div>
                </GlassMorphism>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20 px-4 relative">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-black mb-8">
              Our Vision for <TextGradient>Smart Cities</TextGradient>
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              We envision a future where financial services are seamlessly integrated into smart city infrastructure. CashUp is the foundation for intelligent financial networks that connect citizens with real-time access to banking services.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { icon: '🌍', title: 'Regional Expansion', desc: 'From Egypt to the entire MENA region' },
                { icon: '🤖', title: 'AI-Powered', desc: 'Machine learning for perfect predictions' },
                { icon: '🔐', title: 'Secure & Private', desc: 'Bank-grade security for all transactions' },
                { icon: '📱', title: 'Mobile First', desc: 'Seamless experience on all devices' }
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                >
                  <GlassMorphism className="p-6 border border-emerald-500/20">
                    <div className="text-4xl mb-3">{item.icon}</div>
                    <h3 className="font-bold mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-400">{item.desc}</p>
                  </GlassMorphism>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Team / Values */}
      <section className="py-20 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-black text-center mb-16">
            Our <TextGradient>Core Values</TextGradient>
          </h2>
          <motion.div
            className="grid md:grid-cols-4 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { title: 'Innovation', desc: 'Cutting-edge technology for real-world problems', icon: '⚡' },
              { title: 'Transparency', desc: 'Real-time data you can trust', icon: '👁️' },
              { title: 'Reliability', desc: '99.9% uptime guarantee', icon: '✅' },
              { title: 'Impact', desc: 'Making life easier for millions', icon: '🎯' }
            ].map((value, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
              >
                <GlassMorphism className="p-6 border-2 border-emerald-500/20 text-center h-full hover:border-emerald-400 transition-all duration-300">
                  <div className="text-4xl mb-3">{value.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                  <p className="text-sm text-gray-400">{value.desc}</p>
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
            Join the Revolution
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Be part of the future of financial services in Egypt. Start using CashUp today.
          </p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              to="/subscription"
              className="px-10 py-4 bg-gradient-to-r from-emerald-400 to-emerald-600 text-black font-bold rounded-2xl button-glow inline-block text-lg"
            >
              Get Started Free
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </div>
  )
}
