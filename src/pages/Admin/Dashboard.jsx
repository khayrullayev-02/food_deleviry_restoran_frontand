"use client"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Navbar } from "../../components/Navbar"
import { NeonButton } from "../../components/NeonButton"
import { LoadingSpinner } from "../../components/LoadingSpinner"

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalRestaurants: 0,
    totalOrders: 0,
    totalRevenue: 0,
    activeDeliveries: 0,
    pendingApprovals: 0,
  })
  const [recentActivity, setRecentActivity] = useState([])
  const [systemHealth, setSystemHealth] = useState({
    api: "healthy",
    database: "healthy",
    payments: "healthy",
    notifications: "warning",
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    // Mock data for demo
    setTimeout(() => {
      setStats({
        totalUsers: 15420,
        totalRestaurants: 342,
        totalOrders: 8765,
        totalRevenue: 125430.5,
        activeDeliveries: 23,
        pendingApprovals: 7,
      })

      setRecentActivity([
        {
          id: 1,
          type: "user_registration",
          message: "New user registered: john@example.com",
          timestamp: new Date(Date.now() - 5 * 60 * 1000),
        },
        {
          id: 2,
          type: "restaurant_approval",
          message: "Restaurant approved: Pizza Palace",
          timestamp: new Date(Date.now() - 15 * 60 * 1000),
        },
        {
          id: 3,
          type: "order_completed",
          message: "Order #12345 completed successfully",
          timestamp: new Date(Date.now() - 25 * 60 * 1000),
        },
        {
          id: 4,
          type: "payment_issue",
          message: "Payment failed for order #12344",
          timestamp: new Date(Date.now() - 35 * 60 * 1000),
        },
        {
          id: 5,
          type: "courier_joined",
          message: "New courier registered: Mike Johnson",
          timestamp: new Date(Date.now() - 45 * 60 * 1000),
        },
      ])

      setLoading(false)
    }, 1000)
  }

  const getActivityIcon = (type) => {
    switch (type) {
      case "user_registration":
        return "👤"
      case "restaurant_approval":
        return "🏪"
      case "order_completed":
        return "✅"
      case "payment_issue":
        return "⚠️"
      case "courier_joined":
        return "🚗"
      default:
        return "📊"
    }
  }

  const getActivityColor = (type) => {
    switch (type) {
      case "user_registration":
        return "text-neon-blue"
      case "restaurant_approval":
        return "text-neon-green"
      case "order_completed":
        return "text-neon-green"
      case "payment_issue":
        return "text-red-400"
      case "courier_joined":
        return "text-neon-purple"
      default:
        return "text-white"
    }
  }

  const getHealthColor = (status) => {
    switch (status) {
      case "healthy":
        return "text-neon-green"
      case "warning":
        return "text-yellow-400"
      case "error":
        return "text-red-400"
      default:
        return "text-gray-400"
    }
  }

  const getHealthIcon = (status) => {
    switch (status) {
      case "healthy":
        return "🟢"
      case "warning":
        return "🟡"
      case "error":
        return "🔴"
      default:
        return "⚪"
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
              <h1 className="text-4xl font-bold text-neon-blue neon-text mb-2">Admin Dashboard</h1>
              <p className="text-gray-400">Monitor and manage your food delivery platform</p>
            </div>

            <div className="flex items-center gap-4 mt-4 md:mt-0">
              <NeonButton>Generate Report</NeonButton>
              <NeonButton variant="outline">System Settings</NeonButton>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
            {[
              { label: "Total Users", value: stats.totalUsers.toLocaleString(), color: "neon-blue", icon: "👥" },
              { label: "Restaurants", value: stats.totalRestaurants.toLocaleString(), color: "neon-green", icon: "🏪" },
              { label: "Total Orders", value: stats.totalOrders.toLocaleString(), color: "neon-purple", icon: "📦" },
              { label: "Revenue", value: `$${stats.totalRevenue.toLocaleString()}`, color: "neon-green", icon: "💰" },
              { label: "Active Deliveries", value: stats.activeDeliveries.toString(), color: "neon-blue", icon: "🚗" },
              { label: "Pending Approvals", value: stats.pendingApprovals.toString(), color: "yellow-400", icon: "⏳" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-cyber-dark/80 backdrop-blur-lg border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`text-2xl`}>{stat.icon}</div>
                  <div className={`text-${stat.color} text-sm font-medium`}>+12%</div>
                </div>
                <div className={`text-3xl font-bold text-${stat.color} neon-text mb-2`}>{stat.value}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Recent Activity */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="lg:col-span-2 bg-cyber-dark/80 backdrop-blur-lg border border-neon-green/30 rounded-2xl p-6"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-neon-green neon-text">Recent Activity</h2>
                <NeonButton size="sm">View All</NeonButton>
              </div>

              <div className="space-y-4 max-h-96 overflow-y-auto">
                {recentActivity.map((activity, index) => (
                  <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-cyber-black/50 rounded-lg p-4 hover:bg-cyber-black/70 transition-all duration-300"
                  >
                    <div className="flex items-start gap-4">
                      <div className="text-2xl">{getActivityIcon(activity.type)}</div>
                      <div className="flex-1">
                        <p className={`font-medium ${getActivityColor(activity.type)} mb-1`}>{activity.message}</p>
                        <p className="text-gray-400 text-sm">
                          {activity.timestamp.toLocaleTimeString()} - {activity.timestamp.toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* System Health & Quick Actions */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="space-y-6"
            >
              {/* System Health */}
              <div className="bg-cyber-dark/80 backdrop-blur-lg border border-neon-blue/30 rounded-2xl p-6">
                <h2 className="text-xl font-bold text-neon-blue neon-text mb-4">System Health</h2>
                <div className="space-y-4">
                  {Object.entries(systemHealth).map(([service, status]) => (
                    <div key={service} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-lg">{getHealthIcon(status)}</span>
                        <span className="text-white capitalize">{service}</span>
                      </div>
                      <span className={`text-sm font-medium ${getHealthColor(status)} capitalize`}>{status}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-cyber-dark/80 backdrop-blur-lg border border-neon-purple/30 rounded-2xl p-6">
                <h2 className="text-xl font-bold text-neon-purple neon-text mb-4">Quick Actions</h2>
                <div className="space-y-3">
                  <NeonButton className="w-full justify-start" variant="outline">
                    🏪 Approve Restaurants
                  </NeonButton>
                  <NeonButton className="w-full justify-start" variant="outline">
                    👤 Manage Users
                  </NeonButton>
                  <NeonButton className="w-full justify-start" variant="outline">
                    📊 View Reports
                  </NeonButton>
                  <NeonButton className="w-full justify-start" variant="outline">
                    ⚙️ System Settings
                  </NeonButton>
                  <NeonButton className="w-full justify-start" variant="outline">
                    🚨 Emergency Actions
                  </NeonButton>
                </div>
              </div>

              {/* Performance Metrics */}
              <div className="bg-cyber-dark/80 backdrop-blur-lg border border-neon-green/30 rounded-2xl p-6">
                <h2 className="text-xl font-bold text-neon-green neon-text mb-4">Performance</h2>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-400">Server Load</span>
                      <span className="text-neon-green">23%</span>
                    </div>
                    <div className="w-full bg-cyber-black rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "23%" }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="bg-neon-green h-2 rounded-full neon-glow"
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-400">Database Usage</span>
                      <span className="text-neon-blue">67%</span>
                    </div>
                    <div className="w-full bg-cyber-black rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "67%" }}
                        transition={{ duration: 1, delay: 0.7 }}
                        className="bg-neon-blue h-2 rounded-full neon-glow"
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-400">API Response</span>
                      <span className="text-neon-purple">145ms</span>
                    </div>
                    <div className="w-full bg-cyber-black rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "30%" }}
                        transition={{ duration: 1, delay: 0.9 }}
                        className="bg-neon-purple h-2 rounded-full neon-glow"
                      />
                    </div>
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

export default AdminDashboard
