import { useState, useContext, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { AuthContext } from '../context/AuthContext'
import GlassMorphism from '../components/GlassMorphism'
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const mockData = [
  { time: '00:00', searches: 20 },
  { time: '04:00', searches: 15 },
  { time: '08:00', searches: 45 },
  { time: '12:00', searches: 120 },
  { time: '16:00', searches: 90 },
  { time: '20:00', searches: 75 },
  { time: '24:00', searches: 30 }
]

const mockATMTableData = [
  { id: 1, name: 'NBE - Tahrir Square', status: 'operational', cash: 95, lastUpdate: '2 min ago' },
  { id: 2, name: 'CIB - Nile City', status: 'operational', cash: 60, lastUpdate: '5 min ago' },
  { id: 3, name: 'Banque Misr - Mubarak', status: 'low-cash', cash: 25, lastUpdate: '1 min ago' },
  { id: 4, name: 'NBE - Qasr El-Nile', status: 'operational', cash: 80, lastUpdate: '3 min ago' },
  { id: 5, name: 'ADIB - Downtown', status: 'maintenance', cash: 0, lastUpdate: '10 min ago' }
]

export default function Dashboard() {
  const navigate = useNavigate()
  const { user, logout } = useContext(AuthContext)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  useEffect(() => {
    if (!user) {
      navigate('/login')
    }
  }, [user, navigate])

  if (!user) return null

  const getStatusColor = (status) => {
    switch(status) {
      case 'operational': return 'bg-emerald-500 text-black'
      case 'low-cash': return 'bg-yellow-500 text-black'
      case 'maintenance': return 'bg-red-500 text-white'
      default: return 'bg-gray-500 text-white'
    }
  }

  return (
    <div className="min-h-screen bg-black text-white flex">
      {/* Sidebar */}
      <motion.div
        className={`bg-gray-900/50 border-r border-emerald-500/20 transition-all duration-300 ${
          sidebarOpen ? 'w-64' : 'w-20'
        }`}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <div className="h-full flex flex-col p-4">
          {/* Logo */}
          <div className="flex items-center space-x-2 mb-8 p-4">
            <div className="text-2xl">💳</div>
            {sidebarOpen && <span className="font-black gradient-text">CashUp</span>}
          </div>

          <nav className="flex-1 space-y-2">
            {[
              { icon: '📊', label: 'Dashboard' },
              { icon: '🗺️', label: 'Map View' },
              { icon: '📈', label: 'Analytics' },
              { icon: '⚙️', label: 'Settings' }
            ].map((item, idx) => (
              <motion.button
                key={idx}
                whileHover={{ x: 5 }}
                className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-emerald-500/10 transition-all duration-300 group"
              >
                <span className="text-xl">{item.icon}</span>
                {sidebarOpen && <span className="group-hover:text-emerald-400 transition-colors">{item.label}</span>}
              </motion.button>
            ))}
          </nav>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              logout()
              navigate('/')
            }}
            className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg bg-red-500/20 border border-red-500/30 text-red-400 hover:bg-red-500/30 transition-all duration-300"
          >
            <span className="text-xl">🚪</span>
            {sidebarOpen && <span>Logout</span>}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-full mt-4 p-2 rounded-lg hover:bg-emerald-500/10 transition-all"
          >
            {sidebarOpen ? '◀' : '▶'}
          </motion.button>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <motion.div
          className="p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl font-black mb-2">Welcome back, {user.name}! 👋</h1>
              <p className="text-gray-400">Here's your ATM network performance overview</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-400">Last updated</p>
              <p className="text-lg font-bold text-emerald-400">Just now</p>
            </div>
          </div>

          {/* KPI Cards */}
          <motion.div
            className="grid md:grid-cols-4 gap-4 mb-8"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.1
                }
              }
            }}
            initial="hidden"
            animate="visible"
          >
            {[
              { label: 'Total ATMs', value: '25,705', icon: '🏧', color: 'from-emerald-400 to-emerald-600' },
              { label: 'Active Status', value: '24,256', icon: '✅', color: 'from-blue-400 to-blue-600' },
              { label: 'Low Cash Alerts', value: '449', icon: '⚠️', color: 'from-yellow-400 to-yellow-600' },
              { label: 'Maintenance', value: '12', icon: '🔧', color: 'from-red-400 to-red-600' }
            ].map((kpi, idx) => (
              <motion.div
                key={idx}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 }
                }}
                transition={{ duration: 0.6 }}
              >
                <GlassMorphism className={`p-6 border-2 border-${kpi.color.split('-')[1]}-500/30 hover:scale-105 transition-all duration-300`}>
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-gray-400 text-sm mb-2">{kpi.label}</p>
                      <h3 className="text-3xl font-black">{kpi.value}</h3>
                    </div>
                    <span className="text-3xl">{kpi.icon}</span>
                  </div>
                  <motion.div
                    className={`mt-4 h-1 bg-gradient-to-r ${kpi.color} rounded-full`}
                    animate={{
                      scaleX: [1, 1.05, 1]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity
                    }}
                  />
                </GlassMorphism>
              </motion.div>
            ))}
          </motion.div>

          {/* Charts Section */}
          <div className="grid lg:grid-cols-3 gap-8 mb-8">
            {/* Main Chart */}
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <GlassMorphism className="p-6 border-2 border-emerald-500/20">
                <h3 className="text-2xl font-black mb-6 text-emerald-400">Search Activity - 24h</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={mockData}>
                    <defs>
                      <linearGradient id="colorSearches" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(16, 185, 129, 0.1)" />
                    <XAxis dataKey="time" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip contentStyle={{ backgroundColor: 'rgba(0, 0, 0, 0.8)', border: '1px solid #10b981' }} />
                    <Area type="monotone" dataKey="searches" stroke="#10b981" fillOpacity={1} fill="url(#colorSearches)" />
                  </AreaChart>
                </ResponsiveContainer>
              </GlassMorphism>
            </motion.div>

            {/* Stats Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <GlassMorphism className="p-6 border-2 border-emerald-500/20 h-full">
                <h3 className="text-2xl font-black mb-6 text-emerald-400">Performance</h3>
                <div className="space-y-4">
                  {[
                    { label: 'Uptime', value: '99.9%', color: 'emerald' },
                    { label: 'Avg Response', value: '145ms', color: 'blue' },
                    { label: 'Coverage', value: '94.2%', color: 'green' }
                  ].map((stat, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-gray-400">{stat.label}</span>
                        <span className="font-bold text-emerald-400">{stat.value}</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
                        <motion.div
                          className={`bg-gradient-to-r from-${stat.color}-400 to-${stat.color}-600 h-full`}
                          initial={{ width: 0 }}
                          animate={{ width: stat.value }}
                          transition={{ duration: 1, delay: idx * 0.2 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </GlassMorphism>
            </motion.div>
          </div>

          {/* ATM Status Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <GlassMorphism className="p-6 border-2 border-emerald-500/20">
              <h3 className="text-2xl font-black mb-6 text-emerald-400">ATM Status Overview</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-emerald-500/20">
                      <th className="px-4 py-3 text-left text-gray-400 font-semibold">ATM Name</th>
                      <th className="px-4 py-3 text-left text-gray-400 font-semibold">Status</th>
                      <th className="px-4 py-3 text-left text-gray-400 font-semibold">Cash Level</th>
                      <th className="px-4 py-3 text-left text-gray-400 font-semibold">Last Update</th>
                      <th className="px-4 py-3 text-left text-gray-400 font-semibold">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockATMTableData.map((atm) => (
                      <motion.tr
                        key={atm.id}
                        className="border-b border-emerald-500/10 hover:bg-emerald-500/5 transition-all"
                        whileHover={{ scale: 1.01 }}
                      >
                        <td className="px-4 py-4 font-semibold">{atm.name}</td>
                        <td className="px-4 py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(atm.status)}`}>
                            {atm.status === 'operational' && '🟢 Operational'}
                            {atm.status === 'low-cash' && '🟡 Low Cash'}
                            {atm.status === 'maintenance' && '🔴 Maintenance'}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <div className="w-24 bg-gray-700 rounded-full h-2">
                            <motion.div
                              className="bg-emerald-500 h-2 rounded-full"
                              initial={{ width: 0 }}
                              animate={{ width: `${atm.cash}%` }}
                              transition={{ duration: 0.8, delay: 0.2 }}
                            />
                          </div>
                          <span className="text-xs text-gray-400 ml-2">{atm.cash}%</span>
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-400">{atm.lastUpdate}</td>
                        <td className="px-4 py-4">
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-3 py-1 bg-emerald-500/20 border border-emerald-500/50 text-emerald-400 rounded text-xs font-bold hover:bg-emerald-500/30 transition-all"
                          >
                            Edit
                          </motion.button>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </GlassMorphism>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
