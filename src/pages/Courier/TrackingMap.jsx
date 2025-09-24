"use client"
import { useState, useEffect, useRef } from "react"
import { motion } from "framer-motion"
import { Navbar } from "../../components/Navbar"
import { NeonButton } from "../../components/NeonButton"
import { LoadingSpinner } from "../../components/LoadingSpinner"

const TrackingMap = () => {
  const mapRef = useRef(null)
  const [currentLocation, setCurrentLocation] = useState(null)
  const [activeDelivery, setActiveDelivery] = useState(null)
  const [isTracking, setIsTracking] = useState(false)
  const [routeInfo, setRouteInfo] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    initializeMap()
    getCurrentLocation()
    fetchActiveDelivery()
  }, [])

  const initializeMap = () => {
    // Mock map initialization - in real app, use Leaflet or Google Maps
    setTimeout(() => {
      setLoading(false)
    }, 1000)
  }

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCurrentLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          })
        },
        (error) => {
          console.error("Error getting location:", error)
          // Use mock location for demo
          setCurrentLocation({
            lat: 40.7128,
            lng: -74.006,
          })
        },
      )
    }
  }

  const fetchActiveDelivery = () => {
    // Mock active delivery data
    setActiveDelivery({
      id: "DEL-001",
      orderId: "ORD-001",
      restaurant: {
        name: "Neon Burger Palace",
        address: "123 Cyber Street, Neo City",
        coordinates: { lat: 40.7589, lng: -73.9851 },
      },
      customer: {
        name: "John Doe",
        address: "456 Digital Ave, Tech Town",
        coordinates: { lat: 40.7505, lng: -73.9934 },
      },
      status: "picked_up",
      estimatedTime: "12 min",
      distance: "2.3 km",
    })

    setRouteInfo({
      distance: "2.3 km",
      duration: "12 min",
      traffic: "light",
    })
  }

  const toggleTracking = () => {
    setIsTracking(!isTracking)
    // In real app, start/stop location tracking
  }

  const startNavigation = () => {
    if (activeDelivery) {
      // In real app, open navigation app or start turn-by-turn directions
      alert("Navigation started to customer location")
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

      <div className="pt-20 pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6"
          >
            <div>
              <h1 className="text-4xl font-bold text-neon-purple neon-text mb-2">Live Tracking</h1>
              <p className="text-gray-400">Real-time delivery navigation and tracking</p>
            </div>

            <div className="flex items-center gap-4 mt-4 md:mt-0">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleTracking}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                  isTracking
                    ? "bg-red-500/20 border border-red-500 text-red-400 hover:bg-red-500/30"
                    : "bg-neon-green/20 border border-neon-green text-neon-green hover:bg-neon-green/30"
                }`}
              >
                {isTracking ? "Stop Tracking" : "Start Tracking"}
              </motion.button>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-200px)]">
            {/* Map Container */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-3 bg-cyber-dark/80 backdrop-blur-lg border border-neon-purple/30 rounded-2xl overflow-hidden"
            >
              <div className="h-full relative">
                {/* Mock Map */}
                <div className="w-full h-full bg-gradient-to-br from-cyber-black via-cyber-dark to-cyber-black relative overflow-hidden">
                  {/* Grid Pattern */}
                  <div className="absolute inset-0 opacity-20">
                    <div
                      className="w-full h-full"
                      style={{
                        backgroundImage: `
                          linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px)
                        `,
                        backgroundSize: "50px 50px",
                      }}
                    />
                  </div>

                  {/* Mock Locations */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative w-full h-full max-w-4xl max-h-96">
                      {/* Restaurant Marker */}
                      <motion.div
                        animate={{
                          scale: [1, 1.2, 1],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Number.POSITIVE_INFINITY,
                        }}
                        className="absolute top-1/4 left-1/4 w-6 h-6 bg-neon-blue rounded-full neon-glow flex items-center justify-center"
                      >
                        <span className="text-xs">🏪</span>
                      </motion.div>

                      {/* Current Location */}
                      <motion.div
                        animate={{
                          scale: [1, 1.3, 1],
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Number.POSITIVE_INFINITY,
                        }}
                        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-neon-green rounded-full neon-glow flex items-center justify-center"
                      >
                        <span className="text-sm">🚗</span>
                      </motion.div>

                      {/* Customer Location */}
                      <motion.div
                        animate={{
                          scale: [1, 1.2, 1],
                        }}
                        transition={{
                          duration: 2.5,
                          repeat: Number.POSITIVE_INFINITY,
                        }}
                        className="absolute bottom-1/4 right-1/4 w-6 h-6 bg-neon-pink rounded-full neon-glow flex items-center justify-center"
                      >
                        <span className="text-xs">🏠</span>
                      </motion.div>

                      {/* Route Line */}
                      <svg className="absolute inset-0 w-full h-full pointer-events-none">
                        <motion.path
                          d="M 25% 25% Q 50% 40% 75% 75%"
                          stroke="url(#routeGradient)"
                          strokeWidth="3"
                          fill="none"
                          strokeDasharray="10,5"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 2, ease: "easeInOut" }}
                        />
                        <defs>
                          <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#00FFFF" />
                            <stop offset="50%" stopColor="#FF00FF" />
                            <stop offset="100%" stopColor="#FF1493" />
                          </linearGradient>
                        </defs>
                      </svg>
                    </div>
                  </div>

                  {/* Map Controls */}
                  <div className="absolute top-4 right-4 flex flex-col gap-2">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-10 h-10 bg-cyber-dark/80 border border-neon-blue/50 rounded-lg 
                               text-neon-blue hover:bg-neon-blue/20 transition-all duration-300 flex items-center justify-center"
                    >
                      +
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-10 h-10 bg-cyber-dark/80 border border-neon-blue/50 rounded-lg 
                               text-neon-blue hover:bg-neon-blue/20 transition-all duration-300 flex items-center justify-center"
                    >
                      -
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={getCurrentLocation}
                      className="w-10 h-10 bg-cyber-dark/80 border border-neon-green/50 rounded-lg 
                               text-neon-green hover:bg-neon-green/20 transition-all duration-300 flex items-center justify-center"
                    >
                      📍
                    </motion.button>
                  </div>

                  {/* Status Indicator */}
                  <div className="absolute bottom-4 left-4">
                    <div className="bg-cyber-dark/80 backdrop-blur-lg border border-neon-green/30 rounded-lg px-4 py-2">
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-3 h-3 rounded-full ${
                            isTracking ? "bg-neon-green animate-pulse" : "bg-gray-500"
                          }`}
                        />
                        <span className="text-white text-sm font-medium">
                          {isTracking ? "Live Tracking" : "Tracking Disabled"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Side Panel */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-6"
            >
              {/* Route Info */}
              <div className="bg-cyber-dark/80 backdrop-blur-lg border border-neon-blue/30 rounded-2xl p-6">
                <h2 className="text-xl font-bold text-neon-blue neon-text mb-4">Route Information</h2>
                {routeInfo && (
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Distance:</span>
                      <span className="text-white font-semibold">{routeInfo.distance}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Duration:</span>
                      <span className="text-white font-semibold">{routeInfo.duration}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Traffic:</span>
                      <span className="text-neon-green font-semibold capitalize">{routeInfo.traffic}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Active Delivery */}
              {activeDelivery && (
                <div className="bg-cyber-dark/80 backdrop-blur-lg border border-neon-purple/30 rounded-2xl p-6">
                  <h2 className="text-xl font-bold text-neon-purple neon-text mb-4">Active Delivery</h2>
                  <div className="space-y-4">
                    <div>
                      <p className="text-gray-400 text-sm">Order ID</p>
                      <p className="text-white font-semibold">{activeDelivery.orderId}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Customer</p>
                      <p className="text-white font-semibold">{activeDelivery.customer.name}</p>
                      <p className="text-gray-400 text-sm">{activeDelivery.customer.address}</p>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">ETA:</span>
                      <span className="text-neon-orange font-semibold">{activeDelivery.estimatedTime}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Controls */}
              <div className="space-y-3">
                <NeonButton onClick={startNavigation} className="w-full" variant="secondary">
                  🧭 Start Navigation
                </NeonButton>
                <NeonButton className="w-full" variant="accent">
                  📞 Call Customer
                </NeonButton>
                <NeonButton className="w-full">⚠️ Report Issue</NeonButton>
              </div>

              {/* Quick Stats */}
              <div className="bg-cyber-dark/80 backdrop-blur-lg border border-neon-pink/30 rounded-2xl p-6">
                <h2 className="text-xl font-bold text-neon-pink neon-text mb-4">Today's Stats</h2>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Deliveries:</span>
                    <span className="text-white font-semibold">8</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Distance:</span>
                    <span className="text-white font-semibold">45.2 km</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Earnings:</span>
                    <span className="text-neon-green font-semibold">$67.50</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TrackingMap
