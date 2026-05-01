import { useEffect, useMemo, useRef } from 'react'
import { GoogleMap, InfoWindowF, MarkerF, useJsApiLoader } from '@react-google-maps/api'

const mapContainerStyle = {
  width: '100%',
  height: '100%'
}

const mapOptions = {
  mapTypeControl: false,
  streetViewControl: false,
  fullscreenControl: false,
  clickableIcons: false
}

const markerIconsByStatus = {
  operational: 'https://maps.google.com/mapfiles/ms/icons/green-dot.png',
  'low-cash': 'https://maps.google.com/mapfiles/ms/icons/yellow-dot.png',
  maintenance: 'https://maps.google.com/mapfiles/ms/icons/red-dot.png'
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

const getFallbackMarkerColor = (status) => {
  switch (status) {
    case 'operational':
      return '#10b981'
    case 'low-cash':
      return '#eab308'
    case 'maintenance':
      return '#ef4444'
    default:
      return '#6b7280'
  }
}

const clamp = (value, min, max) => Math.max(min, Math.min(max, value))

function StaticATMMap({ atms, selectedATM, onSelectATM, userLocation, hint }) {
  const points = useMemo(() => {
    const allPoints = [
      { lat: Number(userLocation.lat), lng: Number(userLocation.lng), type: 'user' },
      ...atms.map((atm) => ({
        id: atm.id,
        lat: Number(atm.lat),
        lng: Number(atm.lng),
        status: atm.status,
        type: 'atm'
      }))
    ]

    const lats = allPoints.map((point) => point.lat)
    const lngs = allPoints.map((point) => point.lng)
    const minLat = Math.min(...lats)
    const maxLat = Math.max(...lats)
    const minLng = Math.min(...lngs)
    const maxLng = Math.max(...lngs)
    const latSpan = Math.max(maxLat - minLat, 0.01)
    const lngSpan = Math.max(maxLng - minLng, 0.01)

    return allPoints.map((point) => {
      const x = clamp(((point.lng - minLng) / lngSpan) * 100, 8, 92)
      const y = clamp(100 - ((point.lat - minLat) / latSpan) * 100, 8, 92)
      return { ...point, x, y }
    })
  }, [atms, userLocation.lat, userLocation.lng])

  return (
    <div className="w-full h-full relative bg-gradient-to-br from-gray-900 to-black">
      <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <pattern id="fallback-grid" width="8" height="8" patternUnits="userSpaceOnUse">
            <path d="M 8 0 L 0 0 0 8" fill="none" stroke="#10b981" strokeWidth="0.15" opacity="0.25" />
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#fallback-grid)" />

        <line x1="10" y1="50" x2="90" y2="50" stroke="#10b981" strokeOpacity="0.25" strokeWidth="0.35" />
        <line x1="50" y1="10" x2="50" y2="90" stroke="#10b981" strokeOpacity="0.25" strokeWidth="0.35" />

        {points
          .filter((point) => point.type === 'atm')
          .map((point) => {
            const isSelected = selectedATM?.id === point.id
            return (
              <g key={point.id} onClick={() => onSelectATM(atms.find((atm) => atm.id === point.id) ?? null)} style={{ cursor: 'pointer' }}>
                <circle
                  cx={point.x}
                  cy={point.y}
                  r={isSelected ? 1.5 : 1.1}
                  fill={getFallbackMarkerColor(point.status)}
                />
                {isSelected && (
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r="2.2"
                    fill="none"
                    stroke={getFallbackMarkerColor(point.status)}
                    strokeWidth="0.4"
                    opacity="0.8"
                  />
                )}
              </g>
            )
          })}

        {points
          .filter((point) => point.type === 'user')
          .map((point, index) => (
            <g key={`user-${index}`}>
              <circle cx={point.x} cy={point.y} r="1.1" fill="#60a5fa" />
              <circle cx={point.x} cy={point.y} r="1.9" fill="none" stroke="#60a5fa" strokeWidth="0.3" opacity="0.7" />
            </g>
          ))}
      </svg>

      <div className="absolute top-3 left-3 text-[11px] md:text-xs text-amber-300 bg-black/55 border border-amber-500/30 rounded px-2 py-1">
        {hint}
      </div>
    </div>
  )
}

export default function ATMGoogleMap({ atms, selectedATM, onSelectATM, userLocation }) {
  const mapApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY

  if (!mapApiKey) {
    return (
      <StaticATMMap
        atms={atms}
        selectedATM={selectedATM}
        onSelectATM={onSelectATM}
        userLocation={userLocation}
        hint="Fallback map is active. Add VITE_GOOGLE_MAPS_API_KEY to enable Google Maps."
      />
    )
  }

  return (
    <LoadedATMGoogleMap
      atms={atms}
      selectedATM={selectedATM}
      onSelectATM={onSelectATM}
      userLocation={userLocation}
      mapApiKey={mapApiKey}
    />
  )
}

function LoadedATMGoogleMap({ atms, selectedATM, onSelectATM, userLocation, mapApiKey }) {
  const mapRef = useRef(null)
  const libraries = useMemo(() => [], [])

  const { isLoaded, loadError } = useJsApiLoader({
    id: 'cashup-google-maps',
    googleMapsApiKey: mapApiKey,
    libraries
  })

  useEffect(() => {
    if (!isLoaded || !mapRef.current || !window.google) return

    const bounds = new window.google.maps.LatLngBounds()
    bounds.extend(userLocation)

    atms.forEach((atm) => {
      bounds.extend({ lat: Number(atm.lat), lng: Number(atm.lng) })
    })

    mapRef.current.fitBounds(bounds, 80)

    if (atms.length === 1) {
      mapRef.current.setZoom(15)
    }
  }, [atms, isLoaded, userLocation])

  if (loadError) {
    return (
      <StaticATMMap
        atms={atms}
        selectedATM={selectedATM}
        onSelectATM={onSelectATM}
        userLocation={userLocation}
        hint="Google Maps failed to load. Check API restrictions or billing."
      />
    )
  }

  if (!isLoaded) {
    return (
      <div className="w-full h-full flex items-center justify-center text-sm text-gray-300">
        Loading Google Maps...
      </div>
    )
  }

  return (
    <GoogleMap
      mapContainerStyle={mapContainerStyle}
      center={userLocation}
      zoom={13}
      options={mapOptions}
      onLoad={(map) => {
        mapRef.current = map
      }}
      onUnmount={() => {
        mapRef.current = null
      }}
    >
      <MarkerF
        position={userLocation}
        icon="https://maps.google.com/mapfiles/ms/icons/blue-dot.png"
        title="Your Location"
      />

      {atms.map((atm) => (
        <MarkerF
          key={atm.id}
          position={{ lat: Number(atm.lat), lng: Number(atm.lng) }}
          icon={markerIconsByStatus[atm.status] || 'https://maps.google.com/mapfiles/ms/icons/green-dot.png'}
          title={atm.name}
          onClick={() => onSelectATM(atm)}
        />
      ))}

      {selectedATM && (
        <InfoWindowF
          position={{ lat: Number(selectedATM.lat), lng: Number(selectedATM.lng) }}
          onCloseClick={() => onSelectATM(null)}
        >
          <div className="text-sm">
            <p className="font-semibold">{selectedATM.name}</p>
            <p>Status: {getStatusText(selectedATM.status)}</p>
            <p>Cash: {selectedATM.cash}%</p>
          </div>
        </InfoWindowF>
      )}
    </GoogleMap>
  )
}
