"use client"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Navbar } from "../../components/Navbar"
import { NeonButton } from "../../components/NeonButton"
import { LoadingSpinner } from "../../components/LoadingSpinner"

const OrderStatus = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [selectedOrder, setSelectedOrder] = useState(null)

  const statuses = ["all", "pending", "preparing", "ready", "out_for_delivery", "delivered", "cancelled"]

  useEffect(() => {
    fetchOrders()
  }, [])

  const fetchOrders = async () => {
    try {
      // Mock data - replace with actual API call
      setTimeout(() => {
        setOrders([
          {
            id: "ORD-001",
            customer: {
              name: "John Doe",
              phone: "+1234567890",
              address: "123 Cyber Street, Neo City",
            },
            items: [
              { name: "Neon Burger", quantity: 2, price: 15.99 },
              { name: "Cyber Fries", quantity: 1, price: 8.99 },
            ],
            total: 40.97,
            status: "preparing",
            orderTime: "2024-01-15T14:30:00Z",
            estimatedDelivery: "2024-01-15T15:15:00Z",
            paymentMethod: "card",
            notes: "Extra sauce please",
          },
          {
            id: "ORD-002",
            customer: {
              name: "Jane Smith",
              phone: "+1234567891",
              address: "456 Digital Ave, Tech Town",
            },
            items: [{ name: "Digital Pizza", quantity: 1, price: 18.5 }],
            total: 21.49,
            status: "ready",
            orderTime: "2024-01-15T14:45:00Z",
            estimatedDelivery: "2024-01-15T15:30:00Z",
            paymentMethod: "paypal",
            notes: "",
          },
          {
            id: "ORD-003",
            customer: {
              name: "Mike Johnson",
              phone: "+1234567892",
              address: "789 Virtual Blvd, Metaverse",
            },
            items: [
              { name: "Quantum Tacos", quantity: 3, price: 12.99 },
              { name: "Holographic Drink", quantity: 2, price: 5.99 },
            ],
            total: 50.95,
            status: "out_for_delivery",
            orderTime: "2024-01-15T13:15:00Z",
            estimatedDelivery: "2024-01-15T14:00:00Z",
            paymentMethod: "cash",
            notes: "Ring doorbell twice",
          },
        ])
        setLoading(false)
      }, 1000)
    } catch (error) {
      console.error("Error fetching orders:", error)
      setLoading(false)
    }
  }

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      setOrders(orders.map((order) => (order.id === orderId ? { ...order, status: newStatus } : order)))
      // await ownerAPI.updateOrderStatus(orderId, newStatus)
    } catch (error) {
      console.error("Error updating order status:", error)
    }
  }

  const filteredOrders = selectedStatus === "all" ? orders : orders.filter((order) => order.status === selectedStatus)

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
              <h1 className="text-4xl font-bold text-neon-blue neon-text mb-2">Order Management</h1>
              <p className="text-gray-400">Track and manage incoming orders in real-time</p>
            </div>

            <div className="flex items-center gap-4 mt-4 md:mt-0">
              <div className="text-sm text-gray-400">
                Total Orders: <span className="text-neon-blue font-semibold">{orders.length}</span>
              </div>
              <NeonButton size="sm" onClick={fetchOrders}>
                Refresh
              </NeonButton>
            </div>
          </motion.div>

          {/* Status Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex gap-2 mb-8 overflow-x-auto pb-2"
          >
            {statuses.map((status) => (
              <motion.button
                key={status}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedStatus(status)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedStatus === status
                    ? "bg-neon-blue text-white neon-glow"
                    : "bg-cyber-gray/50 text-gray-300 hover:bg-neon-blue/20 hover:text-neon-blue"
                }`}
              >
                {status.replace("_", " ").charAt(0).toUpperCase() + status.replace("_", " ").slice(1)}
              </motion.button>
            ))}
          </motion.div>

          {/* Orders Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredOrders.map((order, index) => (
                <OrderCard
                  key={order.id}
                  order={order}
                  index={index}
                  onStatusUpdate={updateOrderStatus}
                  onViewDetails={setSelectedOrder}
                />
              ))}
            </AnimatePresence>
          </div>

          {filteredOrders.length === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-16">
              <p className="text-xl text-gray-400">No orders found with the selected status.</p>
            </motion.div>
          )}
        </div>
      </div>

      {/* Order Details Modal */}
      <AnimatePresence>
        {selectedOrder && (
          <OrderDetailsModal
            order={selectedOrder}
            onClose={() => setSelectedOrder(null)}
            onStatusUpdate={updateOrderStatus}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

const OrderCard = ({ order, index, onStatusUpdate, onViewDetails }) => {
  const statusColors = {
    pending: "neon-orange",
    preparing: "neon-blue",
    ready: "neon-purple",
    out_for_delivery: "neon-pink",
    delivered: "neon-green",
    cancelled: "red-500",
  }

  const statusColor = statusColors[order.status] || "gray-500"

  const getNextStatus = (currentStatus) => {
    const statusFlow = {
      pending: "preparing",
      preparing: "ready",
      ready: "out_for_delivery",
      out_for_delivery: "delivered",
    }
    return statusFlow[currentStatus]
  }

  const nextStatus = getNextStatus(order.status)

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateX: -15 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      whileHover={{
        scale: 1.02,
        rotateY: 2,
        rotateX: 2,
      }}
      className={`group relative bg-cyber-dark/80 backdrop-blur-lg border border-${statusColor}/30 
               rounded-2xl p-6 hover:border-${statusColor}/50 transition-all duration-500 
               transform-3d hover-3d`}
    >
      {/* Order Header */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className={`text-xl font-bold text-${statusColor} neon-text`}>{order.id}</h3>
          <p className="text-white font-medium">{order.customer.name}</p>
          <p className="text-gray-400 text-sm">{new Date(order.orderTime).toLocaleTimeString()}</p>
        </div>
        <div className={`px-3 py-1 rounded-full bg-${statusColor}/20 border border-${statusColor}/50`}>
          <span className={`text-${statusColor} text-sm font-semibold capitalize`}>
            {order.status.replace("_", " ")}
          </span>
        </div>
      </div>

      {/* Order Items */}
      <div className="mb-4">
        <h4 className="text-white font-medium mb-2">Items:</h4>
        <div className="space-y-1">
          {order.items.map((item, idx) => (
            <div key={idx} className="flex justify-between text-sm">
              <span className="text-gray-300">
                {item.quantity}x {item.name}
              </span>
              <span className="text-neon-blue">${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Total */}
      <div className="flex justify-between items-center mb-4 pt-2 border-t border-gray-600">
        <span className="text-white font-semibold">Total:</span>
        <span className="text-neon-green font-bold text-lg">${order.total.toFixed(2)}</span>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onViewDetails(order)}
          className="flex-1 px-4 py-2 bg-cyber-black/50 border border-gray-600 rounded-lg 
                   text-gray-300 hover:border-neon-blue hover:text-neon-blue transition-all duration-300"
        >
          Details
        </motion.button>
        {nextStatus && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onStatusUpdate(order.id, nextStatus)}
            className={`flex-1 px-4 py-2 bg-${statusColor}/20 border border-${statusColor}/50 rounded-lg 
                     text-${statusColor} hover:bg-${statusColor}/30 transition-all duration-300`}
          >
            {nextStatus.replace("_", " ").charAt(0).toUpperCase() + nextStatus.replace("_", " ").slice(1)}
          </motion.button>
        )}
      </div>

      {/* Glow Effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div
          className={`absolute inset-0 bg-gradient-to-r from-${statusColor}/5 via-${statusColor}/10 to-${statusColor}/5 rounded-2xl`}
        />
      </div>
    </motion.div>
  )
}

const OrderDetailsModal = ({ order, onClose, onStatusUpdate }) => {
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
        className="bg-cyber-dark border border-neon-blue/50 rounded-2xl p-8 max-w-lg w-full max-h-[90vh] overflow-y-auto neon-border"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-neon-blue neon-text">Order Details</h2>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors duration-200"
          >
            ✕
          </motion.button>
        </div>

        {/* Order Info */}
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Order Information</h3>
            <div className="bg-cyber-black/50 rounded-lg p-4 space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-400">Order ID:</span>
                <span className="text-neon-blue font-semibold">{order.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Order Time:</span>
                <span className="text-white">{new Date(order.orderTime).toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Estimated Delivery:</span>
                <span className="text-white">{new Date(order.estimatedDelivery).toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Payment Method:</span>
                <span className="text-white capitalize">{order.paymentMethod}</span>
              </div>
            </div>
          </div>

          {/* Customer Info */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Customer Information</h3>
            <div className="bg-cyber-black/50 rounded-lg p-4 space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-400">Name:</span>
                <span className="text-white">{order.customer.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Phone:</span>
                <span className="text-white">{order.customer.phone}</span>
              </div>
              <div>
                <span className="text-gray-400">Address:</span>
                <p className="text-white mt-1">{order.customer.address}</p>
              </div>
              {order.notes && (
                <div>
                  <span className="text-gray-400">Notes:</span>
                  <p className="text-white mt-1">{order.notes}</p>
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
                  <div>
                    <span className="text-white font-medium">{item.name}</span>
                    <span className="text-gray-400 ml-2">x{item.quantity}</span>
                  </div>
                  <span className="text-neon-blue font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
              <div className="flex justify-between items-center pt-3 mt-3 border-t border-gray-600">
                <span className="text-white font-bold">Total:</span>
                <span className="text-neon-green font-bold text-xl">${order.total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Status Update Buttons */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Update Status</h3>
            <div className="grid grid-cols-2 gap-3">
              {["preparing", "ready", "out_for_delivery", "delivered"].map((status) => (
                <NeonButton
                  key={status}
                  onClick={() => {
                    onStatusUpdate(order.id, status)
                    onClose()
                  }}
                  size="sm"
                  variant={order.status === status ? "accent" : "primary"}
                  disabled={order.status === status}
                  className="capitalize"
                >
                  {status.replace("_", " ")}
                </NeonButton>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default OrderStatus
