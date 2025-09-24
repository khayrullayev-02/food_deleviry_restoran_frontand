"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { api } from "../../api"
import { Navbar } from "../../components/Navbar"

const PaymentsOverview = () => {
  const [payments, setPayments] = useState([])
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    totalRevenue: 0,
    totalTransactions: 0,
    successfulPayments: 0,
    failedPayments: 0,
    pendingPayments: 0,
  })
  const [filter, setFilter] = useState("all")

  useEffect(() => {
    fetchPayments()
    fetchStats()
  }, [filter])

  const fetchPayments = async () => {
    try {
      setLoading(true)
      const response = await api.get(`/admin/payments?filter=${filter}`)
      setPayments(response.data)
    } catch (error) {
      console.error("Error fetching payments:", error)
    } finally {
      setLoading(false)
    }
  }

  const fetchStats = async () => {
    try {
      const response = await api.get("/admin/payments/stats")
      setStats(response.data)
    } catch (error) {
      console.error("Error fetching payment stats:", error)
    }
  }

  const getPaymentStatusColor = (status) => {
    const colors = {
      completed: "text-green-400 bg-green-500/20",
      pending: "text-yellow-400 bg-yellow-500/20",
      failed: "text-red-400 bg-red-500/20",
      refunded: "text-blue-400 bg-blue-500/20",
    }
    return colors[status] || "text-gray-400 bg-gray-500/20"
  }

  const getPaymentMethodIcon = (method) => {
    const icons = {
      card: "💳",
      cash: "💵",
      wallet: "👛",
      bank: "🏦",
    }
    return icons[method] || "💰"
  }

  const StatCard = ({ title, value, color, icon, subtitle }) => (
    <motion.div
      whileHover={{ scale: 1.02, y: -5 }}
      className={`bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-${color}-500/30 hover:border-${color}-500/50 transition-all duration-300`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-400 text-sm mb-1">{title}</p>
          <p className={`text-2xl font-bold text-${color}-400 mb-1`}>{value}</p>
          {subtitle && <p className="text-gray-500 text-xs">{subtitle}</p>}
        </div>
        <div className={`text-3xl text-${color}-400`}>{icon}</div>
      </div>
    </motion.div>
  )

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <div className="container mx-auto px-4 py-8 pt-24">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            To'lovlar Hisoboti
          </h1>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              title="Umumiy Daromad"
              value={`${stats.totalRevenue?.toLocaleString()} so'm`}
              color="cyan"
              icon="💰"
              subtitle="Bu oyda"
            />
            <StatCard
              title="Tranzaksiyalar"
              value={stats.totalTransactions?.toLocaleString()}
              color="purple"
              icon="📊"
              subtitle="Jami operatsiyalar"
            />
            <StatCard
              title="Muvaffaqiyatli"
              value={stats.successfulPayments?.toLocaleString()}
              color="green"
              icon="✅"
              subtitle={`${((stats.successfulPayments / stats.totalTransactions) * 100 || 0).toFixed(1)}%`}
            />
            <StatCard
              title="Muvaffaqiyatsiz"
              value={stats.failedPayments?.toLocaleString()}
              color="red"
              icon="❌"
              subtitle={`${((stats.failedPayments / stats.totalTransactions) * 100 || 0).toFixed(1)}%`}
            />
          </div>

          {/* Filter Tabs */}
          <div className="flex justify-center mb-8">
            <div className="bg-gray-900/50 backdrop-blur-sm rounded-full p-1 border border-cyan-500/30">
              {[
                { key: "all", label: "Barchasi" },
                { key: "completed", label: "Tugallangan" },
                { key: "pending", label: "Kutilmoqda" },
                { key: "failed", label: "Muvaffaqiyatsiz" },
                { key: "refunded", label: "Qaytarilgan" },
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

          {/* Payments List */}
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400"></div>
            </div>
          ) : payments.length === 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
              <div className="text-6xl mb-4">💳</div>
              <h3 className="text-xl text-gray-400 mb-2">To'lovlar topilmadi</h3>
              <p className="text-gray-500">Bu kategoriyada hozircha to'lovlar yo'q</p>
            </motion.div>
          ) : (
            <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-800/50">
                    <tr>
                      <th className="px-6 py-4 text-left text-cyan-400">ID</th>
                      <th className="px-6 py-4 text-left text-cyan-400">Buyurtma</th>
                      <th className="px-6 py-4 text-left text-cyan-400">Mijoz</th>
                      <th className="px-6 py-4 text-left text-cyan-400">Summa</th>
                      <th className="px-6 py-4 text-left text-cyan-400">Usul</th>
                      <th className="px-6 py-4 text-left text-cyan-400">Holat</th>
                      <th className="px-6 py-4 text-left text-cyan-400">Vaqt</th>
                      <th className="px-6 py-4 text-left text-cyan-400">Amallar</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payments.map((payment, index) => (
                      <motion.tr
                        key={payment.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="border-t border-gray-700/50 hover:bg-gray-800/30 transition-colors"
                      >
                        <td className="px-6 py-4 text-gray-300">#{payment.id}</td>
                        <td className="px-6 py-4">
                          <p className="text-white font-medium">#{payment.order_id}</p>
                          <p className="text-gray-400 text-sm">{payment.restaurant_name}</p>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 flex items-center justify-center text-sm font-bold">
                              {payment.customer_name?.charAt(0)?.toUpperCase()}
                            </div>
                            <div>
                              <p className="text-white font-medium">{payment.customer_name}</p>
                              <p className="text-gray-400 text-sm">{payment.customer_email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-cyan-400 font-semibold text-lg">{payment.amount?.toLocaleString()} so'm</p>
                          {payment.commission && (
                            <p className="text-gray-400 text-sm">
                              Komissiya: {payment.commission?.toLocaleString()} so'm
                            </p>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center space-x-2">
                            <span className="text-2xl">{getPaymentMethodIcon(payment.method)}</span>
                            <span className="text-white capitalize">{payment.method}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-3 py-1 rounded-full text-sm font-medium ${getPaymentStatusColor(payment.status)}`}
                          >
                            {payment.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-gray-400">{payment.created_at}</td>
                        <td className="px-6 py-4">
                          <div className="flex space-x-2">
                            <button className="px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded-lg text-xs transition-colors">
                              Batafsil
                            </button>
                            {payment.status === "completed" && (
                              <button className="px-3 py-1 bg-orange-600 hover:bg-orange-700 rounded-lg text-xs transition-colors">
                                Qaytarish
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

          {/* Payment Methods Distribution */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50"
          >
            <h3 className="text-xl font-semibold text-white mb-6">To'lov Usullari Taqsimoti</h3>
            <div className="grid md:grid-cols-4 gap-4">
              {[
                { method: "card", label: "Karta", percentage: 45, color: "cyan" },
                { method: "cash", label: "Naqd", percentage: 30, color: "green" },
                { method: "wallet", label: "Hamyon", percentage: 20, color: "purple" },
                { method: "bank", label: "Bank", percentage: 5, color: "orange" },
              ].map((item) => (
                <div key={item.method} className="text-center">
                  <div className="text-4xl mb-2">{getPaymentMethodIcon(item.method)}</div>
                  <h4 className="text-white font-medium mb-1">{item.label}</h4>
                  <p className={`text-2xl font-bold text-${item.color}-400 mb-1`}>{item.percentage}%</p>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div
                      className={`bg-gradient-to-r from-${item.color}-500 to-${item.color}-400 h-2 rounded-full transition-all duration-500`}
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default PaymentsOverview
