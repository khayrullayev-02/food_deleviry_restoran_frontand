"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { api } from "../../api"
import { Navbar } from "../../components/Navbar"

const FraudPanel = () => {
  const [fraudAlerts, setFraudAlerts] = useState([])
  const [suspiciousActivities, setSuspiciousActivities] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("alerts")
  const [stats, setStats] = useState({
    totalAlerts: 0,
    resolvedAlerts: 0,
    blockedUsers: 0,
    suspiciousTransactions: 0,
  })

  useEffect(() => {
    fetchFraudData()
  }, [activeTab])

  const fetchFraudData = async () => {
    try {
      setLoading(true)
      const [alertsResponse, activitiesResponse, statsResponse] = await Promise.all([
        api.get("/admin/fraud/alerts"),
        api.get("/admin/fraud/activities"),
        api.get("/admin/fraud/stats"),
      ])
      setFraudAlerts(alertsResponse.data)
      setSuspiciousActivities(activitiesResponse.data)
      setStats(statsResponse.data)
    } catch (error) {
      console.error("Error fetching fraud data:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleAlertAction = async (alertId, action) => {
    try {
      await api.post(`/admin/fraud/alerts/${alertId}/${action}`)
      fetchFraudData()
    } catch (error) {
      console.error(`Error ${action} alert:`, error)
    }
  }

  const getRiskLevel = (level) => {
    const levels = {
      low: { color: "text-yellow-400 bg-yellow-500/20", icon: "⚠️" },
      medium: { color: "text-orange-400 bg-orange-500/20", icon: "🔶" },
      high: { color: "text-red-400 bg-red-500/20", icon: "🚨" },
      critical: { color: "text-red-500 bg-red-600/20", icon: "💀" },
    }
    return levels[level] || levels.low
  }

  const StatCard = ({ title, value, color, icon, subtitle }) => (
    <motion.div
      whileHover={{ scale: 1.02, y: -5 }}
      className={`bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-${color}-500/30 hover:border-${color}-500/50 transition-all duration-300`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-400 text-sm mb-1">{title}</p>
          <p className={`text-3xl font-bold text-${color}-400`}>{value}</p>
          {subtitle && <p className="text-gray-500 text-xs">{subtitle}</p>}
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
          <h1 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
            Firibgarlik Nazorati
          </h1>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              title="Jami Ogohlantirishlar"
              value={stats.totalAlerts?.toLocaleString()}
              color="red"
              icon="🚨"
              subtitle="Bu oyda"
            />
            <StatCard
              title="Hal Qilingan"
              value={stats.resolvedAlerts?.toLocaleString()}
              color="green"
              icon="✅"
              subtitle={`${((stats.resolvedAlerts / stats.totalAlerts) * 100 || 0).toFixed(1)}%`}
            />
            <StatCard
              title="Bloklangan Foydalanuvchilar"
              value={stats.blockedUsers?.toLocaleString()}
              color="orange"
              icon="🚫"
              subtitle="Faol bloklar"
            />
            <StatCard
              title="Shubhali Tranzaksiyalar"
              value={stats.suspiciousTransactions?.toLocaleString()}
              color="yellow"
              icon="⚠️"
              subtitle="Tekshirilmoqda"
            />
          </div>

          {/* Tabs */}
          <div className="flex justify-center mb-8">
            <div className="bg-gray-900/50 backdrop-blur-sm rounded-full p-1 border border-red-500/30">
              {[
                { key: "alerts", label: "Ogohlantirishlar" },
                { key: "activities", label: "Shubhali Faoliyat" },
                { key: "blocked", label: "Bloklangan" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-6 py-3 rounded-full transition-all duration-300 ${
                    activeTab === tab.key
                      ? "bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-lg shadow-red-500/25"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Fraud Alerts Tab */}
          {activeTab === "alerts" && (
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              {loading ? (
                <div className="flex justify-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-400"></div>
                </div>
              ) : fraudAlerts.length === 0 ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
                  <div className="text-6xl mb-4">🛡️</div>
                  <h3 className="text-xl text-gray-400 mb-2">Ogohlantirishlar topilmadi</h3>
                  <p className="text-gray-500">Hozircha shubhali faoliyat aniqlanmadi</p>
                </motion.div>
              ) : (
                <div className="space-y-6">
                  {fraudAlerts.map((alert, index) => {
                    const risk = getRiskLevel(alert.risk_level)
                    return (
                      <motion.div
                        key={alert.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-red-500/30 hover:border-red-500/50 transition-all duration-300"
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex space-x-4">
                            <div className="text-4xl">{risk.icon}</div>
                            <div className="flex-1">
                              <div className="flex items-center space-x-3 mb-2">
                                <h3 className="text-xl font-semibold text-white">{alert.title}</h3>
                                <span className={`px-3 py-1 rounded-full text-sm font-medium ${risk.color}`}>
                                  {alert.risk_level}
                                </span>
                              </div>
                              <p className="text-gray-400 mb-4">{alert.description}</p>
                              <div className="grid md:grid-cols-2 gap-4 text-sm">
                                <div>
                                  <p className="text-gray-500">Foydalanuvchi:</p>
                                  <p className="text-white">
                                    {alert.user_name} (#{alert.user_id})
                                  </p>
                                </div>
                                <div>
                                  <p className="text-gray-500">Vaqt:</p>
                                  <p className="text-white">{alert.created_at}</p>
                                </div>
                                <div>
                                  <p className="text-gray-500">IP Manzil:</p>
                                  <p className="text-white">{alert.ip_address}</p>
                                </div>
                                <div>
                                  <p className="text-gray-500">Tranzaksiya:</p>
                                  <p className="text-white">{alert.transaction_amount?.toLocaleString()} so'm</p>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-col space-y-2">
                            {alert.status === "pending" && (
                              <>
                                <button
                                  onClick={() => handleAlertAction(alert.id, "investigate")}
                                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm transition-colors"
                                >
                                  Tekshirish
                                </button>
                                <button
                                  onClick={() => handleAlertAction(alert.id, "block")}
                                  className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-sm transition-colors"
                                >
                                  Bloklash
                                </button>
                                <button
                                  onClick={() => handleAlertAction(alert.id, "dismiss")}
                                  className="px-4 py-2 bg-gray-600 hover:bg-gray-700 rounded-lg text-sm transition-colors"
                                >
                                  Rad etish
                                </button>
                              </>
                            )}
                            {alert.status === "resolved" && (
                              <span className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg text-sm text-center">
                                Hal qilindi
                              </span>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )
                  })}
                </div>
              )}
            </motion.div>
          )}

          {/* Suspicious Activities Tab */}
          {activeTab === "activities" && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              {loading ? (
                <div className="flex justify-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-400"></div>
                </div>
              ) : (
                <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-800/50">
                        <tr>
                          <th className="px-6 py-4 text-left text-orange-400">Vaqt</th>
                          <th className="px-6 py-4 text-left text-orange-400">Foydalanuvchi</th>
                          <th className="px-6 py-4 text-left text-orange-400">Faoliyat</th>
                          <th className="px-6 py-4 text-left text-orange-400">Risk Darajasi</th>
                          <th className="px-6 py-4 text-left text-orange-400">IP</th>
                          <th className="px-6 py-4 text-left text-orange-400">Amallar</th>
                        </tr>
                      </thead>
                      <tbody>
                        {suspiciousActivities.map((activity, index) => {
                          const risk = getRiskLevel(activity.risk_level)
                          return (
                            <motion.tr
                              key={activity.id}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: index * 0.05 }}
                              className="border-t border-gray-700/50 hover:bg-gray-800/30 transition-colors"
                            >
                              <td className="px-6 py-4 text-gray-300">{activity.timestamp}</td>
                              <td className="px-6 py-4">
                                <div>
                                  <p className="text-white font-medium">{activity.user_name}</p>
                                  <p className="text-gray-400 text-sm">#{activity.user_id}</p>
                                </div>
                              </td>
                              <td className="px-6 py-4">
                                <p className="text-white">{activity.activity_type}</p>
                                <p className="text-gray-400 text-sm">{activity.details}</p>
                              </td>
                              <td className="px-6 py-4">
                                <span className={`px-3 py-1 rounded-full text-sm font-medium ${risk.color}`}>
                                  {risk.icon} {activity.risk_level}
                                </span>
                              </td>
                              <td className="px-6 py-4 text-gray-300">{activity.ip_address}</td>
                              <td className="px-6 py-4">
                                <button className="px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded-lg text-xs transition-colors">
                                  Tekshirish
                                </button>
                              </td>
                            </motion.tr>
                          )
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* Real-time Monitoring */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50"
          >
            <h3 className="text-xl font-semibold text-white mb-6">Real-vaqt Monitoring</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center text-2xl animate-pulse">
                  🟢
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">Tizim Holati</h4>
                <p className="text-green-400 font-medium">Normal</p>
                <p className="text-gray-400 text-sm">Barcha tizimlar ishlayapti</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center text-2xl">
                  📊
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">Faol Monitoring</h4>
                <p className="text-blue-400 font-medium">1,247</p>
                <p className="text-gray-400 text-sm">Kuzatilayotgan tranzaksiyalar</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-2xl">
                  🛡️
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">Himoya Darajasi</h4>
                <p className="text-purple-400 font-medium">Yuqori</p>
                <p className="text-gray-400 text-sm">AI algoritmlari faol</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default FraudPanel
