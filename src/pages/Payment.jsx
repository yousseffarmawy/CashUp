import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import GlassMorphism from '../components/GlassMorphism'

export default function Payment() {
  const navigate = useNavigate()
  const [step, setStep] = useState('details') // details, card, success
  const [cardNumber, setCardNumber] = useState('')
  const [cardName, setCardName] = useState('')
  const [expiryDate, setExpiryDate] = useState('')
  const [cvv, setCvv] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)

  const formatCardNumber = (value) => {
    return value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim().substring(0, 19)
  }

  const handleCardNumberChange = (e) => {
    const value = formatCardNumber(e.target.value)
    setCardNumber(value)
  }

  const handleExpiryChange = (e) => {
    let value = e.target.value.replace(/\D/g, '')
    if (value.length >= 2) {
      value = value.slice(0, 2) + '/' + value.slice(2, 4)
    }
    setExpiryDate(value.substring(0, 5))
  }

  const handleCVVChange = (e) => {
    setCvv(e.target.value.replace(/\D/g, '').substring(0, 4))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsProcessing(true)

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000))

    setIsProcessing(false)
    setStep('success')
  }

  if (step === 'success') {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center relative overflow-hidden">
        {/* Success Confetti */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-emerald-400 rounded-full"
            initial={{
              x: window.innerWidth / 2,
              y: window.innerHeight / 2,
              opacity: 1
            }}
            animate={{
              x: window.innerWidth / 2 + (Math.random() - 0.5) * 500,
              y: window.innerHeight / 2 - Math.random() * 500,
              opacity: 0
            }}
            transition={{
              duration: 2,
              ease: 'easeOut'
            }}
          />
        ))}

        <motion.div
          className="text-center z-10 px-4"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            type: 'spring',
            stiffness: 100,
            damping: 15,
            duration: 0.8
          }}
        >
          {/* Checkmark */}
          <motion.div
            className="w-24 h-24 mx-auto mb-8 flex items-center justify-center"
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 360]
            }}
            transition={{
              duration: 0.6,
              delay: 0.2
            }}
          >
            <div className="w-full h-full rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-neon-glow">
              <motion.svg
                className="w-12 h-12 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </motion.svg>
            </div>
          </motion.div>

          {/* Text */}
          <motion.h1
            className="text-5xl md:text-6xl font-black mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Payment Successful!
          </motion.h1>

          <motion.p
            className="text-xl text-emerald-400 mb-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            ✓ Your subscription has been activated
          </motion.p>

          <motion.p
            className="text-gray-400 mb-8 max-w-md"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            Welcome to CashUp Professional! Your account is now active and you can start exploring real-time ATM data.
          </motion.p>

          {/* Order Details */}
          <motion.div
            className="glass-morphism p-8 rounded-2xl mb-8 inline-block border-2 border-emerald-400"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
          >
            <div className="text-left space-y-3">
              <div className="flex justify-between gap-8">
                <span className="text-gray-400">Order ID:</span>
                <span className="font-bold text-emerald-400">#ORD-2024-789456</span>
              </div>
              <div className="flex justify-between gap-8">
                <span className="text-gray-400">Plan:</span>
                <span className="font-bold text-emerald-400">Professional (Monthly)</span>
              </div>
              <div className="flex justify-between gap-8">
                <span className="text-gray-400">Amount Paid:</span>
                <span className="font-bold text-emerald-400">$99.00</span>
              </div>
              <div className="flex justify-between gap-8">
                <span className="text-gray-400">Next Billing:</span>
                <span className="font-bold text-emerald-400">March 18, 2024</span>
              </div>
            </div>
          </motion.div>

          {/* Buttons */}
          <motion.div
            className="flex flex-col md:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/dashboard')}
              className="px-8 py-3 bg-gradient-to-r from-emerald-400 to-emerald-600 text-black font-bold rounded-lg button-glow"
            >
              Go to Dashboard
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/')}
              className="px-8 py-3 border-2 border-emerald-400 text-emerald-400 font-bold rounded-lg hover:bg-emerald-400/10 transition-all"
            >
              Back to Home
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center relative overflow-hidden px-4 py-10">
      <motion.div
        className="w-full max-w-6xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Payment Form */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <GlassMorphism className="p-10 border-2 border-emerald-400 shadow-neon-glow rounded-3xl">
              <h2 className="text-3xl font-black mb-8">Payment Details</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">Email Address</label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    defaultValue="demo@cashup.com"
                    className="w-full px-4 py-3 bg-black/50 border border-emerald-500/30 rounded-xl text-white focus:border-emerald-400 focus:outline-none"
                  />
                </div>

                {/* Card Details */}
                <div className="space-y-4 bg-black/30 p-6 rounded-xl border border-emerald-500/20">
                  <h3 className="font-bold text-emerald-400 mb-4">Card Information</h3>

                  {/* Cardholder Name */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">Full Name</label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      className="w-full px-4 py-3 bg-black/50 border border-emerald-500/30 rounded-xl text-white focus:border-emerald-400 focus:outline-none"
                    />
                  </div>

                  {/* Card Number */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">Card Number</label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="4532 1488 0343 6467"
                        value={cardNumber}
                        onChange={handleCardNumberChange}
                        maxLength="19"
                        className="w-full px-4 py-3 bg-black/50 border border-emerald-500/30 rounded-xl text-white font-mono focus:border-emerald-400 focus:outline-none"
                      />
                      <span className="absolute right-4 top-3 text-emerald-400 text-xl">💳</span>
                    </div>
                  </div>

                  {/* Expiry & CVV */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">MM/YY</label>
                      <input
                        type="text"
                        placeholder="12/25"
                        value={expiryDate}
                        onChange={handleExpiryChange}
                        maxLength="5"
                        className="w-full px-4 py-3 bg-black/50 border border-emerald-500/30 rounded-xl text-white focus:border-emerald-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">CVV</label>
                      <input
                        type="text"
                        placeholder="123"
                        value={cvv}
                        onChange={handleCVVChange}
                        maxLength="4"
                        className="w-full px-4 py-3 bg-black/50 border border-emerald-500/30 rounded-xl text-white focus:border-emerald-400 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Terms */}
                <label className="flex items-start cursor-pointer group">
                  <input type="checkbox" defaultChecked className="mt-1 w-4 h-4 rounded border-emerald-500 accent-emerald-500" />
                  <span className="ml-3 text-sm text-gray-400 group-hover:text-emerald-400 transition-colors">
                    I agree to the terms and conditions
                  </span>
                </label>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={isProcessing || !cardNumber || !cardName || !expiryDate || !cvv}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-6 py-4 bg-gradient-to-r from-emerald-400 to-emerald-600 text-black font-bold rounded-xl button-glow disabled:opacity-50 disabled:cursor-not-allowed text-lg"
                >
                  {isProcessing ? (
                    <motion.span animate={{ opacity: [1, 0.5, 1] }} transition={{ duration: 1.5, repeat: Infinity }}>
                      Processing Payment...
                    </motion.span>
                  ) : (
                    `Pay $99.00`
                  )}
                </motion.button>
              </form>
            </GlassMorphism>
          </motion.div>

          {/* Order Summary */}
          <motion.div
            className="h-fit"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <GlassMorphism className="p-8 border-2 border-emerald-500/30 rounded-3xl sticky top-32">
              <h3 className="text-2xl font-black mb-6 text-emerald-400">Order Summary</h3>

              <div className="space-y-4 mb-6 pb-6 border-b border-emerald-500/20">
                <div className="flex justify-between">
                  <span className="text-gray-400">Plan</span>
                  <span className="font-bold">Professional</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Billing Cycle</span>
                  <span className="font-bold">Monthly</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Duration</span>
                  <span className="font-bold">1 Month</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Subtotal</span>
                  <span className="font-bold">$99.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Tax</span>
                  <span className="font-bold">$0.00</span>
                </div>
              </div>

              <div className="flex justify-between items-center mb-6">
                <span className="text-lg font-bold">Total</span>
                <span className="text-3xl font-black text-emerald-400">$99.00</span>
              </div>

              {/* Includes */}
              <div className="space-y-2 text-sm">
                <p className="font-bold text-emerald-400 mb-3">This Plan Includes:</p>
                <div className="space-y-2">
                  {[
                    'Everything in Starter',
                    'Advanced Analytics',
                    'Priority Support',
                    'Full API Access',
                    'Custom Alerts'
                  ].map((feature, idx) => (
                    <div key={idx} className="flex items-center text-gray-400">
                      <span className="text-emerald-400 mr-2">✓</span>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>

              {/* Demo Mode Notice */}
              <motion.div
                className="mt-6 p-3 bg-amber-500/20 border border-amber-500/50 rounded-lg text-amber-400 text-xs text-center"
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                💡 Demo Mode - Payment will not be processed
              </motion.div>
            </GlassMorphism>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}
