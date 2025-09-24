"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { api } from "../../api"
import { Navbar } from "../../components/Navbar"

const SalesAnalytics = () => {
  const [analytics, setAnalytics] = useState({
    totalSales: 0,
    totalOrders: 0,
    averageOrder: 0,
    topItems: [],
    salesChart: [],
    revenueGrowth: 0,
  })
  const [loading, setLoading] = useState(true)
  const [timeRange, setTimeRange] = useState("week")

  useEffect(() => {
    fetchAnalytics()
  }, [timeRange])

  const fetchAnalytics = async () => {
    try {
      setLoading(true)
      const response = await api.get(`/analytics/sales?range=${timeRange}`)
      setAnalytics(response.data)
    } catch (error) {
      console.error("Error fetching analytics:", error)
    } finally {
      setLoading(false)
    }
  }

  const StatCard = ({ title, value, icon, change, color = "cyan" }) => (
    <motion.div
      whileHover={{ scale: 1.02, y: -5 }}
      className={`bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-${color}-500/30 hover:border-${color}-500/50 transition-all duration-300`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-400 text-sm mb-1">{title}</p>
          <p className={`text-2xl font-bold text-${color}-400`}>{value}</p>
          {change && (
            <p className={`text-sm ${change > 0 ? "text-green-400" : "text-red-400"}`}>
              {change > 0 ? "↗" : "↘"} {Math.abs(change)}%
            </p>
          )}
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
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Sotuv Analitikasi
            </h1>

            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="bg-gray-800 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyan-500"
            >
              <option value="day">Bugun</option>
              <option value="week">Bu hafta</option>
              <option value="month">Bu oy</option>
              <option value="year">Bu yil</option>
            </select>
          </div>

          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400"></div>
            </div>
          ) : (
            <>
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard
                  title="Umumiy Sotuv"
                  value={`${analytics.totalSales?.toLocaleString()} so'm`}
                  icon="💰"
                  change={analytics.revenueGrowth}
                  color="cyan"
                />
                <StatCard
                  title="Buyurtmalar Soni"
                  value={analytics.totalOrders?.toLocaleString()}
                  icon="📦"
                  change={15}
                  color="purple"
                />
                <StatCard
                  title="O'rtacha Buyurtma"
                  value={`${analytics.averageOrder?.toLocaleString()} so'm`}
                  icon="📊"
                  change={8}
                  color="pink"
                />
                <StatCard
                  title="Faol Mahsulotlar"
                  value={analytics.topItems?.length || 0}
                  icon="🍽️"
                  change={-2}
                  color="orange"
                />
              </div>

              {/* Charts Section */}
              <div className="grid lg:grid-cols-2 gap-8 mb-8">
                {/* Sales Chart */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50"
                >
                  <h3 className="text-xl font-semibold text-white mb-4">Sotuv Dinamikasi</h3>
                  <div className="h-64 flex items-end justify-between space-x-2">
                    {analytics.salesChart?.map((item, index) => (
                      <div key={index} className="flex-1 flex flex-col items-center">
                        <div
                          className="w-full bg-gradient-to-t from-cyan-500 to-purple-500 rounded-t-lg transition-all duration-500 hover:shadow-lg hover:shadow-cyan-500/25"
                          style={{
                            height: `${(item.value / Math.max(...analytics.salesChart.map((i) => i.value))) * 200}px`,
                          }}
                        />
                        <p className="text-xs text-gray-400 mt-2">{item.label}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>

                {/* Top Items */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50"
                >
                  <h3 className="text-xl font-semibold text-white mb-4">Eng Ko'p Sotilgan</h3>
                  <div className="space-y-4">
                    {analytics.topItems?.slice(0, 5).map((item, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                              index === 0
                                ? "bg-yellow-500 text-black"
                                : index === 1
                                  ? "bg-gray-400 text-black"
                                  : index === 2
                                    ? "bg-orange-500 text-black"
                                    : "bg-gray-700 text-white"
                            }`}
                          >
                            {index + 1}
                          </div>
                          <div>
                            <p className="text-white font-medium">{item.name}</p>
                            <p className="text-gray-400 text-sm">{item.sales} ta sotildi</p>
                          </div>
                        </div>
                        <p className="text-cyan-400 font-semibold">{item.revenue?.toLocaleString()} so'm</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Performance Metrics */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50"
              >
                <h3 className="text-xl font-semibold text-white mb-6">Ishlash Ko'rsatkichlari</h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center text-2xl">
                      ✅
                    </div>
                    <h4 className="text-lg font-semibold text-white mb-2">Muvaffaqiyatli</h4>
                    <p className="text-3xl font-bold text-green-400 mb-1">94%</p>
                    <p className="text-gray-400 text-sm">Buyurtmalar bajarildi</p>
                  </div>

                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center text-2xl">
                      ⏱️
                    </div>
                    <h4 className="text-lg font-semibold text-white mb-2">O'rtacha Vaqt</h4>
                    <p className="text-3xl font-bold text-blue-400 mb-1">28 daq</p>
                    <p className="text-gray-400 text-sm">Tayyorlash vaqti</p>
                  </div>

                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-2xl">
                      ⭐
                    </div>
                    <h4 className="text-lg font-semibold text-white mb-2">Reyting</h4>
                    <p className="text-3xl font-bold text-purple-400 mb-1">4.8</p>
                    <p className="text-gray-400 text-sm">Mijozlar baholashi</p>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </motion.div>
      </div>
    </div>
  )
}

export default SalesAnalytics
