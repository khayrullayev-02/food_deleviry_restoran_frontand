"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { useAuth } from "../../contexts/AuthContext"
import { api } from "../../api"
import { Navbar } from "../../components/Navbar"

const MyOrders = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("active")
  const { user } = useAuth()

  useEffect(() => {
    fetchOrders()
  }, [activeTab])

  const fetchOrders = async () => {
    try {
      setLoading(true)
      const response = await api.get(`/orders/customer/${user.id}?status=${activeTab}`)
      setOrders(response.data)
    } catch (error) {
      console.error("Error fetching orders:", error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status) => {
    const colors = {
      pending: "text-yellow-400 border-yellow-400",
      confirmed: "text-blue-400 border-blue-400",
      preparing: "text-orange-400 border-orange-400",
      ready: "text-green-400 border-green-400",
      delivered: "text-emerald-400 border-emerald-400",
      cancelled: "text-red-400 border-red-400",
    }
    return colors[status] || "text-gray-400 border-gray-400"
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <div className="container mx-auto px-4 py-8 pt-24">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Mening Buyurtmalarim
          </h1>

          {/* Tabs */}
          <div className="flex justify-center mb-8">
            <div className="bg-gray-900/50 backdrop-blur-sm rounded-full p-1 border border-cyan-500/30">
              {["active", "completed", "cancelled"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-2 rounded-full transition-all duration-300 ${
                    activeTab === tab
                      ? "bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-lg shadow-cyan-500/25"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {tab === "active" ? "Faol" : tab === "completed" ? "Tugallangan" : "Bekor qilingan"}
                </button>
              ))}
            </div>
          </div>

          {/* Orders List */}
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400"></div>
            </div>
          ) : orders.length === 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
              <div className="text-6xl mb-4">🍽️</div>
              <h3 className="text-xl text-gray-400 mb-2">Buyurtmalar topilmadi</h3>
              <p className="text-gray-500">Bu kategoriyada hozircha buyurtmalar yo'q</p>
            </motion.div>
          ) : (
            <div className="space-y-6">
              {orders.map((order, index) => (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-1">Buyurtma #{order.id}</h3>
                      <p className="text-gray-400">{order.restaurant_name}</p>
                    </div>
                    <div className="text-right">
                      <div
                        className={`px-3 py-1 rounded-full border text-sm font-medium ${getStatusColor(order.status)}`}
                      >
                        {order.status}
                      </div>
                      <p className="text-gray-400 text-sm mt-1">{order.created_at}</p>
                    </div>
                  </div>

                  <div className="border-t border-gray-700/50 pt-4">
                    <div className="flex justify-between items-center">
                      <div className="flex-1">
                        <p className="text-gray-300 mb-2">{order.items?.length || 0} ta mahsulot</p>
                        <div className="flex flex-wrap gap-2">
                          {order.items?.slice(0, 3).map((item, idx) => (
                            <span key={idx} className="px-2 py-1 bg-gray-800 rounded-lg text-sm text-gray-300">
                              {item.name} x{item.quantity}
                            </span>
                          ))}
                          {order.items?.length > 3 && (
                            <span className="px-2 py-1 bg-gray-800 rounded-lg text-sm text-gray-400">
                              +{order.items.length - 3} ta
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-cyan-400">{order.total_amount?.toLocaleString()} so'm</p>
                        {order.status === "delivered" && (
                          <button className="mt-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg text-sm font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300">
                            Qayta buyurtma
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {order.tracking_info && (
                    <div className="mt-4 p-3 bg-gray-800/50 rounded-lg">
                      <p className="text-sm text-gray-300">📍 {order.tracking_info}</p>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}

export default MyOrders
