import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import GlassMorphism from '../components/GlassMorphism'

export default function Subscription() {
  const [billingCycle, setBillingCycle] = useState('monthly')

  const plans = [
    {
      name: 'Starter',
      description: 'Perfect for individuals',
      monthlyPrice: 49,
      yearlyPrice: 490,
      features: [
        'Real-time ATM locations',
        'Basic search filters',
        '5 saved locations',
        'Email support',
        'Limited API access'
      ],
      highlight: false
    },
    {
      name: 'Professional',
      description: 'For power users',
      monthlyPrice: 99,
      yearlyPrice: 990,
      features: [
        'Everything in Starter',
        'Advanced analytics',
        'Unlimited saved locations',
        'Priority support',
        'Full API access',
        'Custom alerts',
        'Queue predictions'
      ],
      highlight: true
    },
    {
      name: 'Enterprise',
      description: 'For large organizations',
      monthlyPrice: 299,
      yearlyPrice: 2990,
      features: [
        'Everything in Professional',
        'White-label solution',
        'Dedicated account manager',
        'Custom integration',
        'Advanced reporting',
        'SLA guarantee',
        'Bank partnerships'
      ],
      highlight: false
    }
  ]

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
      transition: { duration: 0.8 }
    }
  }

  return (
    <div className="relative min-h-screen pt-20 pb-10 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h1 className="text-5xl md:text-6xl font-black mb-4">
            Simple, <span className="gradient-text">Transparent Pricing</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
            Choose the perfect plan for your ATM intelligence needs
          </p>

          {/* Billing Toggle */}
          <motion.div
            className="inline-flex items-center p-1 glass-morphism border-2 border-emerald-400/40 rounded-full"
            whileHover={{ boxShadow: '0 0 20px rgba(16, 185, 129, 0.3)' }}
          >
            {['monthly', 'yearly'].map((cycle) => (
              <button
                key={cycle}
                onClick={() => setBillingCycle(cycle)}
                className={`px-6 py-2 rounded-full font-bold transition-all duration-300 ${
                  billingCycle === cycle
                    ? 'bg-emerald-500 text-black'
                    : 'text-emerald-400 hover:text-emerald-300'
                }`}
              >
                {cycle === 'monthly' ? 'Monthly' : 'Yearly'}
                {cycle === 'yearly' && <span className="ml-2 text-xs bg-emerald-600/20 px-2 py-1 rounded-full">Save 17%</span>}
              </button>
            ))}
          </motion.div>
        </motion.div>

        {/* Pricing Cards */}
        <motion.div
          className="grid md:grid-cols-3 gap-8 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className={`relative ${plan.highlight ? 'md:scale-105 md:z-10' : ''}`}
            >
              {plan.highlight && (
                <motion.div
                  className="absolute -inset-2 bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-3xl opacity-0 blur"
                  animate={{ opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
              )}

              <GlassMorphism className={`h-full p-8 border-2 transition-all duration-300 ${
                plan.highlight
                  ? 'border-emerald-400 shadow-neon-glow'
                  : 'border-emerald-500/20 hover:border-emerald-500/50'
              }`}>
                {/* Premium Badge */}
                {plan.highlight && (
                  <motion.div
                    className="inline-block px-3 py-1 bg-emerald-500/20 border border-emerald-400 text-emerald-400 text-xs font-bold rounded-full mb-4"
                    animate={{ y: [0, -2, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    ⭐ Most Popular
                  </motion.div>
                )}

                {/* Plan Name */}
                <h3 className="text-2xl font-black mb-2">{plan.name}</h3>
                <p className="text-gray-400 text-sm mb-6">{plan.description}</p>

                {/* Price */}
                <motion.div
                  className="mb-8"
                  key={billingCycle}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-baseline">
                    <span className="text-4xl md:text-5xl font-black text-emerald-400">
                      ${billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice}
                    </span>
                    <span className="text-gray-400 ml-2">{billingCycle === 'monthly' ? '/month' : '/year'}</span>
                  </div>
                </motion.div>

                {/* CTA Button */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mb-8"
                >
                  <Link
                    to="/payment"
                    className={`block w-full px-6 py-3 rounded-lg font-bold text-center transition-all duration-300 ${
                      plan.highlight
                        ? 'bg-gradient-to-r from-emerald-400 to-emerald-600 text-black button-glow'
                        : 'border-2 border-emerald-400 text-emerald-400 hover:bg-emerald-400/10'
                    }`}
                  >
                    Get Started
                  </Link>
                </motion.div>

                {/* Features List */}
                <div className="space-y-3">
                  {plan.features.map((feature, fidx) => (
                    <motion.div
                      key={fidx}
                      className="flex items-start"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: fidx * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <span className="text-emerald-400 mr-3 mt-1 text-lg">✓</span>
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </GlassMorphism>
            </motion.div>
          ))}
        </motion.div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl font-black mb-8 text-center">Complete Feature Comparison</h2>
          
          <GlassMorphism className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-emerald-500/20">
                  <th className="px-6 py-4 text-left font-bold text-gray-300">Feature</th>
                  {plans.map((plan, idx) => (
                    <th key={idx} className="px-6 py-4 text-center font-bold text-emerald-400">
                      {plan.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { name: 'Real-time ATM Data', starter: true, pro: true, enterprise: true },
                  { name: 'Advanced Filters', starter: false, pro: true, enterprise: true },
                  { name: 'Queue Predictions', starter: false, pro: true, enterprise: true },
                  { name: 'Custom Alerts', starter: false, pro: true, enterprise: true },
                  { name: 'API Access', starter: 'Limited', pro: 'Full', enterprise: 'Full' },
                  { name: 'White Label', starter: false, pro: false, enterprise: true },
                  { name: 'Dedicated Support', starter: false, pro: false, enterprise: true }
                ].map((feature, idx) => (
                  <tr key={idx} className="border-b border-emerald-500/10 hover:bg-emerald-500/5 transition-all">
                    <td className="px-6 py-4 font-semibold text-gray-300">{feature.name}</td>
                    <td className="px-6 py-4 text-center">
                      {typeof feature.starter === 'boolean' ? (
                        <span className={feature.starter ? '✓' : '✗'} style={{ color: feature.starter ? '#10b981' : '#6b7280' }}>
                          {feature.starter ? '✓' : '✗'}
                        </span>
                      ) : (
                        <span className="text-emerald-400 font-semibold">{feature.starter}</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {typeof feature.pro === 'boolean' ? (
                        <span style={{ color: feature.pro ? '#10b981' : '#6b7280' }}>
                          {feature.pro ? '✓' : '✗'}
                        </span>
                      ) : (
                        <span className="text-emerald-400 font-semibold">{feature.pro}</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {typeof feature.enterprise === 'boolean' ? (
                        <span style={{ color: feature.enterprise ? '#10b981' : '#6b7280' }}>
                          {feature.enterprise ? '✓' : '✗'}
                        </span>
                      ) : (
                        <span className="text-emerald-400 font-semibold">{feature.enterprise}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </GlassMorphism>
        </motion.div>

        {/* FAQ Section */}
        <motion.div
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-black mb-8 text-center">Frequently Asked Questions</h2>
          
          <div className="space-y-4">
            {[
              { q: 'Can I change my plan later?', a: 'Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.' },
              { q: 'Do you offer a free trial?', a: 'Yes, all plans come with a 14-day free trial. No credit card required to start.' },
              { q: 'Is there a cancellation fee?', a: 'No, you can cancel your subscription anytime without any penalties.' },
              { q: 'What payment methods do you accept?', a: 'We accept credit cards, debit cards, and bank transfers. All payments are processed securely.' }
            ].map((faq, idx) => (
              <motion.div
                key={idx}
                className="glass-morphism p-6 rounded-xl"
                whileHover={{ backgroundColor: 'rgba(16, 185, 129, 0.05)' }}
              >
                <h3 className="text-lg font-bold text-emerald-400 mb-2">{faq.q}</h3>
                <p className="text-gray-400">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
