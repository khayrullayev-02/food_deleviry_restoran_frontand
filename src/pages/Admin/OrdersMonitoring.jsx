"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { api } from "../../api"
import { Navbar } from "../../components/Navbar"

const OrdersMonitoring = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState("all")
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    active: 0,
    completed: 0,
    cancelled: 0,
  })

  useEffect(() => {
    fetchOrders()
    fetchStats()
  }, [filter])

  const fetchOrders = async () => {
    try {
      setLoading(true)
      const response = await api.get(`/admin/orders?filter=${filter}`)
      setOrders(response.data)
    } catch (error) {
      console.error("Error fetching orders:", error)
    } finally {
      setLoading(false)
    }
  }

  const fetchStats = async () => {
    try {
      const response = await api.get("/admin/orders/stats")
      setStats(response.data)
    } catch (error) {
      console.error("Error fetching stats:", error)
    }
  }

  const getStatusColor = (status) => {
    const colors = {
      pending: "text-yellow-400 bg-yellow-500/20",
      confirmed: "text-blue-400 bg-blue-500/20",
      preparing: "text-orange-400 bg-orange-500/20",
      ready: "text-green-400 bg-green-500/20",
      delivered: "text-emerald-400 bg-emerald-500/20",
      cancelled: "text-red-400 bg-red-500/20",
    }
    return colors[status] || "text-gray-400 bg-gray-500/20"
  }

  const StatCard = ({ title, value, color, icon }) => (
    <motion.div
      whileHover={{ scale: 1.02, y: -5 }}
      className={`bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-${color}-500/30 hover:border-${color}-500/50 transition-all duration-300`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-400 text-sm mb-1">{title}</p>
          <p className={`text-3xl font-bold text-${color}-400`}>{value}</p>
        </div>
        <div className={`text-4xl text-${color}-400`}>{icon}</div>
      </div>
    </motion.div>
  )

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <div className="container mx-auto px-4 py-8 pt-24">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Buyurtmalar Monitoringi
          </h1>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
            <StatCard title="Jami" value={stats.total} color="cyan" icon="📊" />
            <StatCard title="Kutilmoqda" value={stats.pending} color="yellow" icon="⏳" />
            <StatCard title="Faol" value={stats.active} color="blue" icon="🔄" />
            <StatCard title="Tugallangan" value={stats.completed} color="green" icon="✅" />
            <StatCard title="Bekor qilingan" value={stats.cancelled} color="red" icon="❌" />
          </div>

          {/* Filter Tabs */}
          <div className="flex justify-center mb-8">
            <div className="bg-gray-900/50 backdrop-blur-sm rounded-full p-1 border border-cyan-500/30">
              {[
                { key: "all", label: "Barchasi" },
                { key: "pending", label: "Kutilmoqda" },
                { key: "active", label: "Faol" },
                { key: "completed", label: "Tugallangan" },
                { key: "cancelled", label: "Bekor qilingan" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setFilter(tab.key)}
                  className={`px-4 py-2 rounded-full transition-all duration-300 text-sm ${
                    filter === tab.key
                      ? "bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-lg shadow-cyan-500/25"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {tab.label}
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
              <div className="text-6xl mb-4">📦</div>
              <h3 className="text-xl text-gray-400 mb-2">Buyurtmalar topilmadi</h3>
              <p className="text-gray-500">Bu kategoriyada hozircha buyurtmalar yo'q</p>
            </motion.div>
          ) : (
            <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-800/50">
                    <tr>
                      <th className="px-6 py-4 text-left text-cyan-400">ID</th>
                      <th className="px-6 py-4 text-left text-cyan-400">Mijoz</th>
                      <th className="px-6 py-4 text-left text-cyan-400">Restoran</th>
                      <th className="px-6 py-4 text-left text-cyan-400">Kuryer</th>
                      <th className="px-6 py-4 text-left text-cyan-400">Summa</th>
                      <th className="px-6 py-4 text-left text-cyan-400">Holat</th>
                      <th className="px-6 py-4 text-left text-cyan-400">Vaqt</th>
                      <th className="px-6 py-4 text-left text-cyan-400">Amallar</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order, index) => (
                      <motion.tr
                        key={order.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="border-t border-gray-700/50 hover:bg-gray-800/30 transition-colors"
                      >
                        <td className="px-6 py-4 text-gray-300">#{order.id}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 flex items-center justify-center text-sm font-bold">
                              {order.customer_name?.charAt(0)?.toUpperCase()}
                            </div>
                            <div>
                              <p className="text-white font-medium">{order.customer_name}</p>
                              <p className="text-gray-400 text-sm">{order.customer_phone}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-white">{order.restaurant_name}</p>
                          <p className="text-gray-400 text-sm">{order.items_count} ta mahsulot</p>
                        </td>
                        <td className="px-6 py-4">
                          {order.courier_name ? (
                            <div>
                              <p className="text-white">{order.courier_name}</p>
                              <p className="text-gray-400 text-sm">{order.courier_phone}</p>
                            </div>
                          ) : (
                            <span className="text-gray-500">Tayinlanmagan</span>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-cyan-400 font-semibold">{order.total_amount?.toLocaleString()} so'm</p>
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}
                          >
                            {order.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-gray-400">{order.created_at}</td>
                        <td className="px-6 py-4">
                          <div className="flex space-x-2">
                            <button className="px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded-lg text-xs transition-colors">
                              Ko'rish
                            </button>
                            {order.status === "pending" && (
                              <button className="px-3 py-1 bg-red-600 hover:bg-red-700 rounded-lg text-xs transition-colors">
                                Bekor qilish
                              </button>
                            )}
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}

export default OrdersMonitoring
