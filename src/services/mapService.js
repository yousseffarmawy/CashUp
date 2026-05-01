import { mockATMs } from '../data/mockAtms'
import { isSupabaseEnabled, supabase } from '../lib/supabaseClient'

const EARTH_RADIUS_KM = 6371

const toRadians = (value) => (value * Math.PI) / 180

const distanceKm = (lat1, lng1, lat2, lng2) => {
  const latDelta = toRadians(lat2 - lat1)
  const lngDelta = toRadians(lng2 - lng1)

  const a =
    Math.sin(latDelta / 2) * Math.sin(latDelta / 2) +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(lngDelta / 2) *
      Math.sin(lngDelta / 2)

  return EARTH_RADIUS_KM * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

const applyFilters = (atms, filters = {}) => {
  const { bank = 'All', status = 'All', minCash = 0 } = filters

  return atms.filter((atm) => {
    if (bank !== 'All' && atm.bank !== bank) return false
    if (status !== 'All' && atm.status !== status) return false
    if (atm.cash < minCash) return false
    return true
  })
}

const withDistance = (atms, origin) => {
  return atms.map((atm) => {
    const lat = Number(atm.lat)
    const lng = Number(atm.lng)
    const cash = Number(atm.cash)
    const computedDistance = distanceKm(origin.lat, origin.lng, lat, lng)

    return {
      ...atm,
      lat,
      lng,
      cash,
      distance: Number(computedDistance.toFixed(1))
    }
  })
}

const sortByDistance = (atms) => [...atms].sort((a, b) => a.distance - b.distance)

const getFromMock = (origin, radiusMeters, filters = {}) => {
  const radiusKm = radiusMeters / 1000

  const filtered = applyFilters(mockATMs, filters)
  const withCalculatedDistance = withDistance(filtered, origin)
  const inRange = withCalculatedDistance.filter((atm) => atm.distance <= radiusKm)

  return sortByDistance(inRange)
}

const getFromSupabase = async (origin, radiusMeters, filters = {}) => {
  if (!supabase) return []

  let query = supabase
    .from('atms')
    .select('id, name, bank, status, cash, lat, lng, updated_at')

  if (filters.bank && filters.bank !== 'All') {
    query = query.eq('bank', filters.bank)
  }

  if (filters.status && filters.status !== 'All') {
    query = query.eq('status', filters.status)
  }

  if (typeof filters.minCash === 'number') {
    query = query.gte('cash', filters.minCash)
  }

  const { data, error } = await query

  if (error) {
    throw error
  }

  const radiusKm = radiusMeters / 1000
  const normalized = withDistance(data ?? [], origin)
  const inRange = normalized.filter((atm) => atm.distance <= radiusKm)

  return sortByDistance(inRange)
}

export const initMap = () => {
  console.log('Maps initialized')
}

export const searchNearbyATMs = async (lat, lng, radius = 5000, filters = {}) => {
  const origin = { lat, lng }

  if (!isSupabaseEnabled) {
    return getFromMock(origin, radius, filters)
  }

  try {
    return await getFromSupabase(origin, radius, filters)
  } catch (error) {
    console.error('Supabase ATM fetch failed. Falling back to mock data:', error)
    return getFromMock(origin, radius, filters)
  }
}

export const getATMStatus = async (atmId) => {
  if (!isSupabaseEnabled || !supabase) {
    const mockATM = mockATMs.find((atm) => String(atm.id) === String(atmId))
    return {
      status: mockATM?.status ?? 'unknown',
      cash: mockATM?.cash ?? 0,
      lastUpdate: new Date().toISOString()
    }
  }

  try {
    const { data, error } = await supabase
      .from('atms')
      .select('status, cash, updated_at')
      .eq('id', atmId)
      .single()

    if (error) throw error

    return {
      status: data.status,
      cash: Number(data.cash),
      lastUpdate: data.updated_at
    }
  } catch (error) {
    console.error('Failed to get ATM status from Supabase:', error)
    return {
      status: 'unknown',
      cash: 0,
      lastUpdate: new Date().toISOString()
    }
  }
}
