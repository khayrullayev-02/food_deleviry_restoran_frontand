"use client"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Navbar } from "../../components/Navbar"
import { NeonButton } from "../../components/NeonButton"
import { LoadingSpinner } from "../../components/LoadingSpinner"

const AssignedOrders = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [courierStatus, setCourierStatus] = useState("available")

  useEffect(() => {
    fetchAssignedOrders()
  }, [])

  const fetchAssignedOrders = async () => {
    try {
      // Mock data - replace with actual API call
      setTimeout(() => {
        setOrders([
          {
            id: "DEL-001",
            orderId: "ORD-001",
            restaurant: {
              name: "Neon Burger Palace",
              address: "123 Cyber Street, Neo City",
              phone: "+1234567890",
            },
            customer: {
              name: "John Doe",
              address: "456 Digital Ave, Tech Town",
              phone: "+1234567891",
              instructions: "Ring doorbell twice",
            },
            items: [
              { name: "Neon Burger", quantity: 2 },
              { name: "Cyber Fries", quantity: 1 },
            ],
            total: 40.97,
            status: "ready_for_pickup",
            assignedAt: "2024-01-15T14:30:00Z",
            estimatedDelivery: "2024-01-15T15:15:00Z",
            distance: "2.3 km",
            earnings: 8.5,
          },
          {
            id: "DEL-002",
            orderId: "ORD-002",
            restaurant: {
              name: "Digital Pizza Co",
              address: "789 Virtual Blvd, Metaverse",
              phone: "+1234567892",
            },
            customer: {
              name: "Jane Smith",
              address: "321 Hologram St, Future City",
              phone: "+1234567893",
              instructions: "Leave at door",
            },
            items: [{ name: "Digital Pizza", quantity: 1 }],
            total: 21.49,
            status: "picked_up",
            assignedAt: "2024-01-15T14:00:00Z",
            estimatedDelivery: "2024-01-15T14:45:00Z",
            distance: "1.8 km",
            earnings: 6.75,
          },
        ])
        setLoading(false)
      }, 1000)
    } catch (error) {
      console.error("Error fetching assigned orders:", error)
      setLoading(false)
    }
  }

  const updateDeliveryStatus = async (deliveryId, newStatus) => {
    try {
      setOrders(orders.map((order) => (order.id === deliveryId ? { ...order, status: newStatus } : order)))
      // await courierAPI.updateDeliveryStatus(deliveryId, newStatus)
    } catch (error) {
      console.error("Error updating delivery status:", error)
    }
  }

  const toggleCourierStatus = () => {
    const newStatus = courierStatus === "available" ? "busy" : "available"
    setCourierStatus(newStatus)
    // API call to update courier status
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
              <h1 className="text-4xl font-bold text-neon-blue neon-text mb-2">Assigned Deliveries</h1>
              <p className="text-gray-400">Manage your delivery assignments and track earnings</p>
            </div>

            {/* Courier Status Toggle */}
            <div className="flex items-center gap-4 mt-4 md:mt-0">
              <div className="text-sm text-gray-400">
                Status:{" "}
                <span
                  className={`font-semibold ${courierStatus === "available" ? "text-neon-green" : "text-neon-orange"}`}
                >
                  {courierStatus.charAt(0).toUpperCase() + courierStatus.slice(1)}
                </span>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleCourierStatus}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                  courierStatus === "available"
                    ? "bg-neon-orange/20 border border-neon-orange text-neon-orange hover:bg-neon-orange/30"
                    : "bg-neon-green/20 border border-neon-green text-neon-green hover:bg-neon-green/30"
                }`}
              >
                Go {courierStatus === "available" ? "Busy" : "Available"}
              </motion.button>
            </div>
          </motion.div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <StatCard
              title="Active Orders"
              value={orders.filter((o) => o.status !== "delivered").length}
              color="neon-blue"
            />
            <StatCard title="Today's Earnings" value="$45.25" color="neon-green" />
            <StatCard title="Completed Today" value="12" color="neon-purple" />
            <StatCard title="Average Rating" value="4.8" color="neon-pink" />
          </div>

          {/* Orders List */}
          <div className="space-y-6">
            <AnimatePresence>
              {orders.map((order, index) => (
                <DeliveryCard
                  key={order.id}
                  order={order}
                  index={index}
                  onStatusUpdate={updateDeliveryStatus}
                  onViewDetails={setSelectedOrder}
                />
              ))}
            </AnimatePresence>
          </div>

          {orders.length === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-16">
              <div className="w-32 h-32 mx-auto mb-8 bg-cyber-dark rounded-full flex items-center justify-center border-2 border-neon-blue/30">
                <svg className="w-16 h-16 text-neon-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-neon-blue neon-text mb-4">No Active Deliveries</h2>
              <p className="text-gray-400 mb-8">You're all caught up! New orders will appear here when assigned.</p>
              <NeonButton onClick={fetchAssignedOrders}>Refresh Orders</NeonButton>
            </motion.div>
          )}
        </div>
      </div>

      {/* Order Details Modal */}
      <AnimatePresence>
        {selectedOrder && <OrderDetailsModal order={selectedOrder} onClose={() => setSelectedOrder(null)} />}
      </AnimatePresence>
    </div>
  )
}

const StatCard = ({ title, value, color }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.05, rotateY: 5 }}
      className={`bg-cyber-dark/80 backdrop-blur-lg border border-${color}/30 rounded-2xl p-6 
                 hover:border-${color}/50 transition-all duration-500 transform-3d`}
    >
      <p className="text-gray-400 text-sm mb-1">{title}</p>
      <p className={`text-2xl font-bold text-${color} neon-text`}>{value}</p>
    </motion.div>
  )
}

const DeliveryCard = ({ order, index, onStatusUpdate, onViewDetails }) => {
  const statusColors = {
    ready_for_pickup: "neon-orange",
    picked_up: "neon-blue",
    out_for_delivery: "neon-purple",
    delivered: "neon-green",
  }

  const statusColor = statusColors[order.status] || "gray-500"

  const getNextAction = (status) => {
    const actions = {
      ready_for_pickup: { action: "picked_up", label: "Mark Picked Up" },
      picked_up: { action: "out_for_delivery", label: "Start Delivery" },
      out_for_delivery: { action: "delivered", label: "Mark Delivered" },
    }
    return actions[status]
  }

  const nextAction = getNextAction(order.status)

  return (
    <motion.div
      initial={{ opacity: 0, x: -50, rotateX: -15 }}
      animate={{ opacity: 1, x: 0, rotateX: 0 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      whileHover={{ scale: 1.01, rotateY: 1 }}
      className={`bg-cyber-dark/80 backdrop-blur-lg border border-${statusColor}/30 rounded-2xl p-6 
                 hover:border-${statusColor}/50 transition-all duration-500 transform-3d`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Order Info */}
        <div className="lg:col-span-2">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className={`text-xl font-bold text-${statusColor} neon-text mb-1`}>{order.id}</h3>
              <p className="text-gray-400 text-sm">Order: {order.orderId}</p>
              <p className="text-gray-400 text-sm">Assigned: {new Date(order.assignedAt).toLocaleTimeString()}</p>
            </div>
            <div className={`px-3 py-1 rounded-full bg-${statusColor}/20 border border-${statusColor}/50`}>
              <span className={`text-${statusColor} text-sm font-semibold capitalize`}>
                {order.status.replace("_", " ")}
              </span>
            </div>
          </div>

          {/* Restaurant & Customer Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="bg-cyber-black/50 rounded-lg p-4">
              <h4 className="text-neon-blue font-semibold mb-2">📍 Pickup</h4>
              <p className="text-white font-medium">{order.restaurant.name}</p>
              <p className="text-gray-400 text-sm">{order.restaurant.address}</p>
              <p className="text-gray-400 text-sm">{order.restaurant.phone}</p>
            </div>
            <div className="bg-cyber-black/50 rounded-lg p-4">
              <h4 className="text-neon-pink font-semibold mb-2">🏠 Delivery</h4>
              <p className="text-white font-medium">{order.customer.name}</p>
              <p className="text-gray-400 text-sm">{order.customer.address}</p>
              <p className="text-gray-400 text-sm">{order.customer.phone}</p>
              {order.customer.instructions && (
                <p className="text-neon-orange text-sm mt-1">Note: {order.customer.instructions}</p>
              )}
            </div>
          </div>

          {/* Order Items */}
          <div className="bg-cyber-black/50 rounded-lg p-4">
            <h4 className="text-white font-semibold mb-2">Order Items:</h4>
            <div className="space-y-1">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex justify-between text-sm">
                  <span className="text-gray-300">
                    {item.quantity}x {item.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Panel */}
        <div className="space-y-4">
          {/* Earnings & Distance */}
          <div className="bg-cyber-black/50 rounded-lg p-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-400">Distance:</span>
              <span className="text-neon-blue font-semibold">{order.distance}</span>
            </div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-400">Earnings:</span>
              <span className="text-neon-green font-bold">${order.earnings}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Order Total:</span>
              <span className="text-white font-semibold">${order.total.toFixed(2)}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onViewDetails(order)}
              className="w-full px-4 py-3 bg-cyber-black/50 border border-gray-600 rounded-lg 
                       text-gray-300 hover:border-neon-blue hover:text-neon-blue transition-all duration-300"
            >
              View Details
            </motion.button>

            {nextAction && (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onStatusUpdate(order.id, nextAction.action)}
                className={`w-full px-4 py-3 bg-${statusColor}/20 border border-${statusColor}/50 rounded-lg 
                         text-${statusColor} hover:bg-${statusColor}/30 transition-all duration-300 font-semibold`}
              >
                {nextAction.label}
              </motion.button>
            )}

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full px-4 py-3 bg-neon-purple/20 border border-neon-purple/50 rounded-lg 
                       text-neon-purple hover:bg-neon-purple/30 transition-all duration-300"
            >
              📍 Navigate
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full px-4 py-3 bg-neon-pink/20 border border-neon-pink/50 rounded-lg 
                       text-neon-pink hover:bg-neon-pink/30 transition-all duration-300"
            >
              📞 Call Customer
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

const OrderDetailsModal = ({ order, onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-cyber-black/80 backdrop-blur-lg flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, rotateX: -15 }}
        animate={{ scale: 1, rotateX: 0 }}
        exit={{ scale: 0.8, rotateX: -15 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="bg-cyber-dark border border-neon-blue/50 rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto neon-border"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-neon-blue neon-text">Delivery Details</h2>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors duration-200"
          >
            ✕
          </motion.button>
        </div>

        <div className="space-y-6">
          {/* Delivery Info */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Delivery Information</h3>
            <div className="bg-cyber-black/50 rounded-lg p-4 space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-400">Delivery ID:</span>
                <span className="text-neon-blue font-semibold">{order.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Order ID:</span>
                <span className="text-white">{order.orderId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Distance:</span>
                <span className="text-white">{order.distance}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Earnings:</span>
                <span className="text-neon-green font-bold">${order.earnings}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Estimated Delivery:</span>
                <span className="text-white">{new Date(order.estimatedDelivery).toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Restaurant Details */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Pickup Location</h3>
            <div className="bg-cyber-black/50 rounded-lg p-4">
              <p className="text-neon-blue font-semibold text-lg">{order.restaurant.name}</p>
              <p className="text-white mt-1">{order.restaurant.address}</p>
              <p className="text-gray-400 mt-1">{order.restaurant.phone}</p>
            </div>
          </div>

          {/* Customer Details */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Delivery Location</h3>
            <div className="bg-cyber-black/50 rounded-lg p-4">
              <p className="text-neon-pink font-semibold text-lg">{order.customer.name}</p>
              <p className="text-white mt-1">{order.customer.address}</p>
              <p className="text-gray-400 mt-1">{order.customer.phone}</p>
              {order.customer.instructions && (
                <div className="mt-3 p-3 bg-neon-orange/10 border border-neon-orange/30 rounded-lg">
                  <p className="text-neon-orange font-semibold">Special Instructions:</p>
                  <p className="text-white mt-1">{order.customer.instructions}</p>
                </div>
              )}
            </div>
          </div>

          {/* Order Items */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Order Items</h3>
            <div className="bg-cyber-black/50 rounded-lg p-4">
              {order.items.map((item, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center py-2 border-b border-gray-600 last:border-b-0"
                >
                  <span className="text-white">{item.name}</span>
                  <span className="text-gray-400">x{item.quantity}</span>
                </div>
              ))}
              <div className="flex justify-between items-center pt-3 mt-3 border-t border-gray-600">
                <span className="text-white font-bold">Order Total:</span>
                <span className="text-neon-green font-bold text-xl">${order.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default AssignedOrders
