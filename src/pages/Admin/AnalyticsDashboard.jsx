"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { api } from "../../api"
import { Navbar } from "../../components/Navbar"

const AnalyticsDashboard = () => {
  const [analytics, setAnalytics] = useState({
    overview: {
      totalUsers: 0,
      totalRestaurants: 0,
      totalOrders: 0,
      totalRevenue: 0,
    },
    charts: {
      userGrowth: [],
      orderTrends: [],
      revenueByMonth: [],
      topRestaurants: [],
    },
    performance: {
      averageDeliveryTime: 0,
      customerSatisfaction: 0,
      orderSuccessRate: 0,
      activeUsers: 0,
    },
  })
  const [loading, setLoading] = useState(true)
  const [timeRange, setTimeRange] = useState("month")

  useEffect(() => {
    fetchAnalytics()
  }, [timeRange])

  const fetchAnalytics = async () => {
    try {
      setLoading(true)
      const response = await api.get(`/admin/analytics?range=${timeRange}`)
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
          <p className={`text-3xl font-bold text-${color}-400`}>{value}</p>
          {change && (
            <p className={`text-sm ${change > 0 ? "text-green-400" : "text-red-400"}`}>
              {change > 0 ? "↗" : "↘"} {Math.abs(change)}%
            </p>
          )}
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
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Analitika Dashboard
            </h1>

            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="bg-gray-800 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyan-500"
            >
              <option value="week">Bu hafta</option>
              <option value="month">Bu oy</option>
              <option value="quarter">Bu chorak</option>
              <option value="year">Bu yil</option>
            </select>
          </div>

          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400"></div>
            </div>
          ) : (
            <>
              {/* Overview Stats */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard
                  title="Jami Foydalanuvchilar"
                  value={analytics.overview.totalUsers?.toLocaleString()}
                  icon="👥"
                  change={12}
                  color="cyan"
                />
                <StatCard
                  title="Restoranlar"
                  value={analytics.overview.totalRestaurants?.toLocaleString()}
                  icon="🏪"
                  change={8}
                  color="purple"
                />
                <StatCard
                  title="Buyurtmalar"
                  value={analytics.overview.totalOrders?.toLocaleString()}
                  icon="📦"
                  change={25}
                  color="green"
                />
                <StatCard
                  title="Daromad"
                  value={`${analytics.overview.totalRevenue?.toLocaleString()} so'm`}
                  icon="💰"
                  change={18}
                  color="orange"
                />
              </div>

              {/* Charts Section */}
              <div className="grid lg:grid-cols-2 gap-8 mb-8">
                {/* User Growth Chart */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50"
                >
                  <h3 className="text-xl font-semibold text-white mb-4">Foydalanuvchilar O'sishi</h3>
                  <div className="h-64 flex items-end justify-between space-x-2">
                    {analytics.charts.userGrowth?.map((item, index) => (
                      <div key={index} className="flex-1 flex flex-col items-center">
                        <div
                          className="w-full bg-gradient-to-t from-cyan-500 to-blue-500 rounded-t-lg transition-all duration-500 hover:shadow-lg hover:shadow-cyan-500/25"
                          style={{
                            height: `${(item.value / Math.max(...analytics.charts.userGrowth.map((i) => i.value))) * 200}px`,
                          }}
                        />
                        <p className="text-xs text-gray-400 mt-2">{item.label}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>

                {/* Revenue Chart */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50"
                >
                  <h3 className="text-xl font-semibold text-white mb-4">Oylik Daromad</h3>
                  <div className="h-64 flex items-end justify-between space-x-2">
                    {analytics.charts.revenueByMonth?.map((item, index) => (
                      <div key={index} className="flex-1 flex flex-col items-center">
                        <div
                          className="w-full bg-gradient-to-t from-green-500 to-emerald-500 rounded-t-lg transition-all duration-500 hover:shadow-lg hover:shadow-green-500/25"
                          style={{
                            height: `${(item.value / Math.max(...analytics.charts.revenueByMonth.map((i) => i.value))) * 200}px`,
                          }}
                        />
                        <p className="text-xs text-gray-400 mt-2">{item.label}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Performance Metrics */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 mb-8"
              >
                <h3 className="text-xl font-semibold text-white mb-6">Ishlash Ko'rsatkichlari</h3>
                <div className="grid md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center text-2xl">
                      ⏱️
                    </div>
                    <h4 className="text-lg font-semibold text-white mb-2">O'rtacha Yetkazish</h4>
                    <p className="text-3xl font-bold text-blue-400 mb-1">
                      {analytics.performance.averageDeliveryTime} daq
                    </p>
                    <p className="text-gray-400 text-sm">Yetkazish vaqti</p>
                  </div>

                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center text-2xl">
                      😊
                    </div>
                    <h4 className="text-lg font-semibold text-white mb-2">Mijoz Mamnuniyati</h4>
                    <p className="text-3xl font-bold text-green-400 mb-1">
                      {analytics.performance.customerSatisfaction}%
                    </p>
                    <p className="text-gray-400 text-sm">Ijobiy baholar</p>
                  </div>

                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-2xl">
                      ✅
                    </div>
                    <h4 className="text-lg font-semibold text-white mb-2">Muvaffaqiyat Darajasi</h4>
                    <p className="text-3xl font-bold text-purple-400 mb-1">{analytics.performance.orderSuccessRate}%</p>
                    <p className="text-gray-400 text-sm">Tugallangan buyurtmalar</p>
                  </div>

                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center text-2xl">
                      🔥
                    </div>
                    <h4 className="text-lg font-semibold text-white mb-2">Faol Foydalanuvchilar</h4>
                    <p className="text-3xl font-bold text-orange-400 mb-1">
                      {analytics.performance.activeUsers?.toLocaleString()}
                    </p>
                    <p className="text-gray-400 text-sm">Kunlik faol</p>
                  </div>
                </div>
              </motion.div>

              {/* Top Restaurants */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50"
              >
                <h3 className="text-xl font-semibold text-white mb-6">Eng Yaxshi Restoranlar</h3>
                <div className="space-y-4">
                  {analytics.charts.topRestaurants?.slice(0, 5).map((restaurant, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${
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
                          <p className="text-white font-medium">{restaurant.name}</p>
                          <p className="text-gray-400 text-sm">
                            {restaurant.orders} buyurtma • ⭐ {restaurant.rating}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-cyan-400 font-semibold">{restaurant.revenue?.toLocaleString()} so'm</p>
                        <p className="text-gray-400 text-sm">{restaurant.growth}% o'sish</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </>
          )}
        </motion.div>
      </div>
    </div>
  )
}

export default AnalyticsDashboard
