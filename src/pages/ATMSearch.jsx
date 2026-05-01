import { useEffect, useMemo, useState } from 'react'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import GlassMorphism from '../components/GlassMorphism'
import ATMGoogleMap from '../components/ATMGoogleMap'
import { searchNearbyATMs } from '../services/mapService'

const defaultLocation = { lat: 30.0444, lng: 31.2357 }

const getStatusColor = (status) => {
  switch (status) {
    case 'operational':
      return 'bg-emerald-500'
    case 'low-cash':
      return 'bg-yellow-500'
    case 'maintenance':
      return 'bg-red-500'
    default:
      return 'bg-gray-500'
  }
}

const getStatusText = (status) => {
  switch (status) {
    case 'operational':
      return 'Operational'
    case 'low-cash':
      return 'Low Cash'
    case 'maintenance':
      return 'Maintenance'
    default:
      return 'Unknown'
  }
}

export default function ATMSearch() {
  const [selectedATM, setSelectedATM] = useState(null)
  const [userLocation, setUserLocation] = useState(defaultLocation)
  const [filters, setFilters] = useState({
    bank: 'All',
    status: 'All',
    minCash: 0
  })
  const [showFilters, setShowFilters] = useState(false)
  const [atms, setAtms] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  const filterPayload = useMemo(
    () => ({
      bank: filters.bank,
      status: filters.status,
      minCash: filters.minCash
    }),
    [filters.bank, filters.status, filters.minCash]
  )

  useEffect(() => {
    if (!navigator.geolocation) return

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        })
      },
      () => {
        setUserLocation(defaultLocation)
      }
    )
  }, [])

  useEffect(() => {
    let isCancelled = false

    const loadATMs = async () => {
      setIsLoading(true)
      setError('')

      try {
        const results = await searchNearbyATMs(
          userLocation.lat,
          userLocation.lng,
          5000,
          filterPayload
        )

        if (!isCancelled) {
          setAtms(results)
        }
      } catch (fetchError) {
        console.error('Failed to load ATM list:', fetchError)
        if (!isCancelled) {
          setError('Could not load ATM data right now.')
          setAtms([])
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false)
        }
      }
    }

    loadATMs()

    return () => {
      isCancelled = true
    }
  }, [filterPayload, userLocation.lat, userLocation.lng])

  useEffect(() => {
    if (selectedATM && !atms.some((atm) => atm.id === selectedATM.id)) {
      setSelectedATM(null)
    }
  }, [atms, selectedATM])

  const availableBanks = useMemo(() => {
    const defaultBanks = ['NBE', 'CIB', 'BankMisr', 'ADIB']
    const banksFromData = atms.map((atm) => atm.bank).filter(Boolean)
    return ['All', ...new Set([...defaultBanks, ...banksFromData])]
  }, [atms])

  return (
    <div className="relative min-h-screen pt-20 pb-10 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-6xl font-black mb-4">
            Find <span className="gradient-text">Nearby ATMs</span>
          </h1>
          <p className="text-xl text-gray-400">Discover ATMs with real-time status and availability</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          <motion.div
            className="lg:col-span-2 order-2 lg:order-1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <GlassMorphism className="p-4 md:p-6 h-full">
              <div className="relative w-full h-96 md:h-[500px] bg-black rounded-xl overflow-hidden border border-emerald-500/30">
                <ATMGoogleMap
                  atms={atms}
                  selectedATM={selectedATM}
                  onSelectATM={setSelectedATM}
                  userLocation={userLocation}
                />

                <div className="absolute bottom-4 left-4 text-xs text-gray-300 bg-black/50 px-3 py-2 rounded-lg border border-emerald-500/20 pointer-events-none">
                  <div>Blue: Your Location</div>
                  <div>Green/Yellow/Red: ATM status</div>
                </div>
              </div>
            </GlassMorphism>
          </motion.div>

          <motion.div
            className="order-1 lg:order-2 flex flex-col gap-6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="w-full px-4 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-black font-bold rounded-xl hover:shadow-neon-glow transition-all lg:hidden"
            >
              {showFilters ? 'Hide Filters' : 'Show Filters'}
            </button>

            <GlassMorphism className={`p-6 ${showFilters ? 'block' : 'hidden'} lg:block`}>
              <h3 className="text-xl font-bold text-emerald-400 mb-4">Filters</h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">Bank</label>
                  <select
                    value={filters.bank}
                    onChange={(e) => setFilters({ ...filters, bank: e.target.value })}
                    className="w-full px-3 py-2 bg-black/50 border border-emerald-500/30 rounded text-white focus:border-emerald-500 focus:outline-none"
                  >
                    {availableBanks.map((bankName) => (
                      <option key={bankName}>{bankName}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">Status</label>
                  <select
                    value={filters.status}
                    onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                    className="w-full px-3 py-2 bg-black/50 border border-emerald-500/30 rounded text-white focus:border-emerald-500 focus:outline-none"
                  >
                    <option>All</option>
                    <option>operational</option>
                    <option>low-cash</option>
                    <option>maintenance</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">Minimum Cash Level: {filters.minCash}%</label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={filters.minCash}
                    onChange={(e) => setFilters({ ...filters, minCash: parseInt(e.target.value, 10) })}
                    className="w-full accent-emerald-500"
                  />
                </div>
              </div>

              <button
                onClick={() => setFilters({ bank: 'All', status: 'All', minCash: 0 })}
                className="w-full mt-6 px-4 py-2 border border-emerald-500/30 text-emerald-400 rounded hover:bg-emerald-500/10 transition-all"
              >
                Reset Filters
              </button>
            </GlassMorphism>

            <div className="space-y-3 max-h-96 lg:max-h-96 overflow-y-auto">
              {isLoading && (
                <div className="glass-morphism p-4 rounded-xl border border-emerald-500/20 text-sm text-gray-300">
                  Loading nearby ATMs...
                </div>
              )}

              {!isLoading && error && (
                <div className="glass-morphism p-4 rounded-xl border border-red-500/40 text-sm text-red-300">
                  {error}
                </div>
              )}

              {!isLoading && !error && atms.length === 0 && (
                <div className="glass-morphism p-4 rounded-xl border border-emerald-500/20 text-sm text-gray-300">
                  No ATMs matched your filters.
                </div>
              )}

              {!isLoading && !error && atms.map((atm) => (
                <motion.div
                  key={atm.id}
                  onClick={() => setSelectedATM(atm)}
                  className={`cursor-pointer p-4 rounded-xl border transition-all duration-300 ${
                    selectedATM?.id === atm.id
                      ? 'glass-morphism border-emerald-400 bg-emerald-500/20 shadow-neon-glow'
                      : 'glass-morphism border-emerald-500/20 hover:border-emerald-500/50'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-white">{atm.name}</h4>
                    <span className={`px-2 py-1 rounded text-xs font-bold text-white ${getStatusColor(atm.status)}`}>
                      {getStatusText(atm.status)}
                    </span>
                  </div>
                  <div className="text-sm text-gray-400 space-y-1">
                    <div>Distance: {atm.distance} km away</div>
                    <div>
                      Cash Level: <span className="text-emerald-400">{atm.cash}%</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {selectedATM && (
          <motion.div
            className="fixed bottom-0 left-0 right-0 lg:max-w-md lg:bottom-4 lg:right-4 p-6 glass-morphism border-2 border-emerald-400 rounded-2xl shadow-neon-glow m-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-black text-emerald-400">{selectedATM.name}</h3>
              <button onClick={() => setSelectedATM(null)} className="text-gray-400 hover:text-emerald-400">
                x
              </button>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Distance:</span>
                <span className="text-emerald-400 font-bold">{selectedATM.distance} km</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Bank:</span>
                <span className="text-emerald-400 font-bold">{selectedATM.bank}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Cash Level:</span>
                <div className="w-24 bg-gray-700 rounded-full h-2">
                  <div className="bg-emerald-500 h-2 rounded-full" style={{ width: `${selectedATM.cash}%` }}></div>
                </div>
              </div>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${selectedATM.lat},${selectedATM.lng}`}
                target="_blank"
                rel="noreferrer"
                className="block w-full mt-4 px-4 py-2 bg-emerald-500 text-black text-center font-bold rounded-lg hover:bg-emerald-600 transition-all"
              >
                Get Directions
              </a>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
