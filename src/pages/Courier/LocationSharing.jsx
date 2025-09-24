"use client"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Navbar } from "../../components/Navbar"
import { NeonButton } from "../../components/NeonButton"
import { LoadingSpinner } from "../../components/LoadingSpinner"

const LocationSharing = () => {
  const [locationSharing, setLocationSharing] = useState(false)
  const [currentLocation, setCurrentLocation] = useState(null)
  const [locationHistory, setLocationHistory] = useState([])
  const [accuracy, setAccuracy] = useState(null)
  const [loading, setLoading] = useState(true)
  const [lastUpdate, setLastUpdate] = useState(null)

  useEffect(() => {
    checkLocationPermission()
    fetchLocationHistory()
  }, [])

  const checkLocationPermission = async () => {
    if (navigator.geolocation) {
      try {
        const position = await getCurrentPosition()
        setCurrentLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        })
        setAccuracy(position.coords.accuracy)
        setLastUpdate(new Date())
      } catch (error) {
        console.error("Location permission denied:", error)
        // Use mock location for demo
        setCurrentLocation({
          lat: 40.7128,
          lng: -74.006,
        })
        setAccuracy(10)
        setLastUpdate(new Date())
      }
    }
    setLoading(false)
  }

  const getCurrentPosition = () => {
    return new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(resolve, reject, {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      })
    })
  }

  const fetchLocationHistory = () => {
    // Mock location history data
    const mockHistory = []
    const now = new Date()
    for (let i = 0; i < 10; i++) {
      mockHistory.push({
        id: i,
        timestamp: new Date(now.getTime() - i * 5 * 60 * 1000), // 5 minutes apart
        lat: 40.7128 + (Math.random() - 0.5) * 0.01,
        lng: -74.006 + (Math.random() - 0.5) * 0.01,
        accuracy: Math.floor(Math.random() * 20) + 5,
        speed: Math.floor(Math.random() * 50) + 10, // km/h
      })
    }
    setLocationHistory(mockHistory)
  }

  const toggleLocationSharing = async () => {
    if (!locationSharing) {
      try {
        const position = await getCurrentPosition()
        setCurrentLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        })
        setAccuracy(position.coords.accuracy)
        setLastUpdate(new Date())
        setLocationSharing(true)
        // Start location tracking interval
        startLocationTracking()
      } catch (error) {
        alert("Location permission is required for delivery tracking")
      }
    } else {
      setLocationSharing(false)
      // Stop location tracking
      stopLocationTracking()
    }
  }

  const startLocationTracking = () => {
    // In real app, set up interval to update location
    console.log("Started location tracking")
  }

  const stopLocationTracking = () => {
    // In real app, clear location tracking interval
    console.log("Stopped location tracking")
  }

  const refreshLocation = async () => {
    try {
      const position = await getCurrentPosition()
      setCurrentLocation({
        lat: position.coords.latitude,
        lng: position.coords.longitude,
      })
      setAccuracy(position.coords.accuracy)
      setLastUpdate(new Date())
    } catch (error) {
      alert("Failed to get current location")
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex items-center justify-center min-h-screen">
          <LoadingSpinner size="xl" />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8"
          >
            <div>
              <h1 className="text-4xl font-bold text-neon-green neon-text mb-2">Location Sharing</h1>
              <p className="text-gray-400">Manage your location sharing for real-time delivery tracking</p>
            </div>

            <div className="flex items-center gap-4 mt-4 md:mt-0">
              <div className="text-sm text-gray-400">
                Status:{" "}
                <span className={`font-semibold ${locationSharing ? "text-neon-green" : "text-red-400"}`}>
                  {locationSharing ? "Active" : "Inactive"}
                </span>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleLocationSharing}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                  locationSharing
                    ? "bg-red-500/20 border border-red-500 text-red-400 hover:bg-red-500/30"
                    : "bg-neon-green/20 border border-neon-green text-neon-green hover:bg-neon-green/30"
                }`}
              >
                {locationSharing ? "Stop Sharing" : "Start Sharing"}
              </motion.button>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Current Location */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-2 bg-cyber-dark/80 backdrop-blur-lg border border-neon-green/30 rounded-2xl p-6"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white">Current Location</h2>
                <NeonButton onClick={refreshLocation} size="sm">
                  🔄 Refresh
                </NeonButton>
              </div>

              {currentLocation ? (
                <div className="space-y-6">
                  {/* Location Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-cyber-black/50 rounded-lg p-4">
                      <h3 className="text-neon-blue font-semibold mb-3">Coordinates</h3>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-gray-400">Latitude:</span>
                          <span className="text-white font-mono">{currentLocation.lat.toFixed(6)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Longitude:</span>
                          <span className="text-white font-mono">{currentLocation.lng.toFixed(6)}</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-cyber-black/50 rounded-lg p-4">
                      <h3 className="text-neon-purple font-semibold mb-3">Accuracy</h3>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-gray-400">GPS Accuracy:</span>
                          <span className="text-white">{accuracy ? `±${accuracy}m` : "Unknown"}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Last Update:</span>
                          <span className="text-white">{lastUpdate ? lastUpdate.toLocaleTimeString() : "Never"}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Location Visualization */}
                  <div className="bg-cyber-black/50 rounded-lg p-6">
                    <h3 className="text-white font-semibold mb-4">Location Visualization</h3>
                    <div className="relative h-64 bg-gradient-to-br from-cyber-black to-cyber-dark rounded-lg overflow-hidden">
                      {/* Grid Pattern */}
                      <div className="absolute inset-0 opacity-20">
                        <div
                          className="w-full h-full"
                          style={{
                            backgroundImage: `
                              linear-gradient(rgba(0, 255, 0, 0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(0, 255, 0, 0.1) 1px, transparent 1px)
                            `,
                            backgroundSize: "30px 30px",
                          }}
                        />
                      </div>

                      {/* Current Location Marker */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <motion.div
                          animate={{
                            scale: [1, 1.3, 1],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Number.POSITIVE_INFINITY,
                          }}
                          className="w-12 h-12 bg-neon-green rounded-full neon-glow flex items-center justify-center relative"
                        >
                          <span className="text-xl">📍</span>
                          {/* Accuracy Circle */}
                          <div
                            className="absolute border-2 border-neon-green/30 rounded-full animate-pulse"
                            style={{
                              width: `${Math.min(accuracy || 10, 100)}px`,
                              height: `${Math.min(accuracy || 10, 100)}px`,
                            }}
                          />
                        </motion.div>
                      </div>

                      {/* Status Indicator */}
                      <div className="absolute top-4 left-4">
                        <div className="bg-cyber-dark/80 backdrop-blur-lg border border-neon-green/30 rounded-lg px-3 py-2">
                          <div className="flex items-center gap-2">
                            <div
                              className={`w-2 h-2 rounded-full ${
                                locationSharing ? "bg-neon-green animate-pulse" : "bg-gray-500"
                              }`}
                            />
                            <span className="text-white text-sm">
                              {locationSharing ? "Sharing Active" : "Sharing Inactive"}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-16">
                  <div className="w-24 h-24 mx-auto mb-6 bg-cyber-dark rounded-full flex items-center justify-center border-2 border-gray-600">
                    <span className="text-4xl">📍</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-400 mb-2">Location Not Available</h3>
                  <p className="text-gray-500 mb-6">Enable location permissions to start sharing your location</p>
                  <NeonButton onClick={checkLocationPermission}>Enable Location</NeonButton>
                </div>
              )}
            </motion.div>

            {/* Side Panel */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-6"
            >
              {/* Location Settings */}
              <div className="bg-cyber-dark/80 backdrop-blur-lg border border-neon-blue/30 rounded-2xl p-6">
                <h2 className="text-xl font-bold text-neon-blue neon-text mb-4">Settings</h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-white">High Accuracy</span>
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      className="w-12 h-6 bg-neon-blue/20 border border-neon-blue rounded-full relative transition-all duration-300"
                    >
                      <div className="w-5 h-5 bg-neon-blue rounded-full absolute left-0.5 top-0.5 transition-transform duration-300 transform translate-x-5" />
                    </motion.button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white">Auto Update</span>
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      className="w-12 h-6 bg-neon-green/20 border border-neon-green rounded-full relative transition-all duration-300"
                    >
                      <div className="w-5 h-5 bg-neon-green rounded-full absolute left-0.5 top-0.5 transition-transform duration-300 transform translate-x-5" />
                    </motion.button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white">Background Tracking</span>
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      className="w-12 h-6 bg-gray-600 border border-gray-500 rounded-full relative transition-all duration-300"
                    >
                      <div className="w-5 h-5 bg-gray-400 rounded-full absolute left-0.5 top-0.5 transition-transform duration-300" />
                    </motion.button>
                  </div>
                </div>
              </div>

              {/* Privacy Info */}
              <div className="bg-cyber-dark/80 backdrop-blur-lg border border-neon-purple/30 rounded-2xl p-6">
                <h2 className="text-xl font-bold text-neon-purple neon-text mb-4">Privacy</h2>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-neon-green rounded-full mt-2 flex-shrink-0" />
                    <p className="text-gray-300">Location is only shared during active deliveries</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-neon-blue rounded-full mt-2 flex-shrink-0" />
                    <p className="text-gray-300">Data is encrypted and secure</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-neon-purple rounded-full mt-2 flex-shrink-0" />
                    <p className="text-gray-300">You can stop sharing anytime</p>
                  </div>
                </div>
              </div>

              {/* Location History */}
              <div className="bg-cyber-dark/80 backdrop-blur-lg border border-neon-green/30 rounded-2xl p-6">
                <h2 className="text-xl font-bold text-neon-green neon-text mb-4">Recent Locations</h2>
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {locationHistory.map((location, index) => (
                    <motion.div
                      key={location.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-cyber-black/50 rounded-lg p-3"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-white text-sm font-medium">
                          {location.timestamp.toLocaleTimeString()}
                        </span>
                        <span className="text-neon-green text-xs">±{location.accuracy}m</span>
                      </div>
                      <div className="text-xs text-gray-400 space-y-1">
                        <div>Lat: {location.lat.toFixed(6)}</div>
                        <div>Lng: {location.lng.toFixed(6)}</div>
                        <div>Speed: {location.speed} km/h</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LocationSharing
