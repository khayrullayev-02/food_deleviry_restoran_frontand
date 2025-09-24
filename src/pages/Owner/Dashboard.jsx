"use client"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Navbar } from "../../components/Navbar"
import { NeonButton } from "../../components/NeonButton"
import { LoadingSpinner } from "../../components/LoadingSpinner"
import { ownerAPI } from "../../api/endpoints"

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [timeRange, setTimeRange] = useState("today")

  useEffect(() => {
    fetchDashboardData()
  }, [timeRange])

  const fetchDashboardData = async () => {
    try {
      const data = await ownerAPI.getDashboard()
      setDashboardData(data)
    } catch (error) {
      console.error("Error fetching dashboard data:", error)
    } finally {
      setLoading(false)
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

  const stats = dashboardData || {
    totalOrders: 156,
    revenue: 2847.5,
    avgOrderValue: 18.25,
    activeOrders: 12,
    completedToday: 89,
    rating: 4.7,
    reviewCount: 234,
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
              <h1 className="text-4xl font-bold text-neon-blue neon-text mb-2">Restaurant Dashboard</h1>
              <p className="text-gray-400">Monitor your restaurant's performance in real-time</p>
            </div>

            {/* Time Range Selector */}
            <div className="flex gap-2 mt-4 md:mt-0">
              {["today", "week", "month"].map((range) => (
                <motion.button
                  key={range}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setTimeRange(range)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    timeRange === range
                      ? "bg-neon-purple text-white neon-glow"
                      : "bg-cyber-gray/50 text-gray-300 hover:bg-neon-purple/20 hover:text-neon-purple"
                  }`}
                >
                  {range.charAt(0).toUpperCase() + range.slice(1)}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              title="Total Orders"
              value={stats.totalOrders}
              icon="📦"
              color="neon-blue"
              trend="+12%"
              delay={0.1}
            />
            <StatCard
              title="Revenue"
              value={`$${stats.revenue.toFixed(2)}`}
              icon="💰"
              color="neon-green"
              trend="+8.5%"
              delay={0.2}
            />
            <StatCard
              title="Avg Order Value"
              value={`$${stats.avgOrderValue.toFixed(2)}`}
              icon="📊"
              color="neon-purple"
              trend="+3.2%"
              delay={0.3}
            />
            <StatCard
              title="Active Orders"
              value={stats.activeOrders}
              icon="🔥"
              color="neon-orange"
              trend="Live"
              delay={0.4}
            />
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Recent Orders */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="lg:col-span-2 bg-cyber-dark/80 backdrop-blur-lg border border-neon-blue/30 rounded-2xl p-6"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white">Recent Orders</h2>
                <NeonButton size="sm">View All</NeonButton>
              </div>

              <div className="space-y-4">
                {[...Array(5)].map((_, index) => (
                  <OrderItem key={index} index={index} />
                ))}
              </div>
            </motion.div>

            {/* Quick Actions & Performance */}
            <div className="space-y-6">
              {/* Quick Actions */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="bg-cyber-dark/80 backdrop-blur-lg border border-neon-purple/30 rounded-2xl p-6"
              >
                <h2 className="text-xl font-bold text-white mb-4">Quick Actions</h2>
                <div className="space-y-3">
                  <QuickActionButton icon="🍕" label="Add Menu Item" color="neon-blue" />
                  <QuickActionButton icon="📋" label="View Orders" color="neon-purple" />
                  <QuickActionButton icon="📊" label="Analytics" color="neon-pink" />
                  <QuickActionButton icon="⚙️" label="Settings" color="neon-green" />
                </div>
              </motion.div>

              {/* Performance Metrics */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7, duration: 0.8 }}
                className="bg-cyber-dark/80 backdrop-blur-lg border border-neon-pink/30 rounded-2xl p-6"
              >
                <h2 className="text-xl font-bold text-white mb-4">Performance</h2>
                <div className="space-y-4">
                  <PerformanceMetric
                    label="Customer Rating"
                    value={stats.rating}
                    max={5}
                    color="neon-blue"
                    suffix="⭐"
                  />
                  <PerformanceMetric label="Order Completion" value={94} max={100} color="neon-green" suffix="%" />
                  <PerformanceMetric label="Avg Prep Time" value={18} max={30} color="neon-purple" suffix="min" />
                </div>
              </motion.div>
            </div>
          </div>

          {/* Revenue Chart */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="mt-8 bg-cyber-dark/80 backdrop-blur-lg border border-neon-green/30 rounded-2xl p-6"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Revenue Overview</h2>
            <div className="h-64 flex items-end justify-between gap-2">
              {[...Array(12)].map((_, index) => (
                <motion.div
                  key={index}
                  initial={{ height: 0 }}
                  animate={{ height: `${Math.random() * 80 + 20}%` }}
                  transition={{ delay: 1 + index * 0.1, duration: 0.5 }}
                  className="flex-1 bg-gradient-to-t from-neon-blue to-neon-purple rounded-t-lg neon-glow"
                  style={{ minWidth: "20px" }}
                />
              ))}
            </div>
            <div className="flex justify-between mt-4 text-sm text-gray-400">
              {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((month) => (
                <span key={month}>{month}</span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

const StatCard = ({ title, value, icon, color, trend, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateX: -15 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ delay, duration: 0.6 }}
      whileHover={{
        scale: 1.05,
        rotateY: 5,
        rotateX: 5,
      }}
      className={`bg-cyber-dark/80 backdrop-blur-lg border border-${color}/30 rounded-2xl p-6 
                 hover:border-${color}/50 transition-all duration-500 transform-3d hover-3d`}
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`text-3xl p-3 bg-${color}/20 rounded-xl`}>{icon}</div>
        <div className={`text-${color} text-sm font-semibold`}>{trend}</div>
      </div>
      <div>
        <p className="text-gray-400 text-sm mb-1">{title}</p>
        <p className={`text-2xl font-bold text-${color} neon-text`}>{value}</p>
      </div>
    </motion.div>
  )
}

const OrderItem = ({ index }) => {
  const orders = [
    { id: "#ORD-001", customer: "John Doe", items: "2x Pizza, 1x Coke", amount: "$24.99", status: "preparing" },
    { id: "#ORD-002", customer: "Jane Smith", items: "1x Burger, 1x Fries", amount: "$18.50", status: "ready" },
    { id: "#ORD-003", customer: "Mike Johnson", items: "3x Tacos", amount: "$15.75", status: "delivered" },
    { id: "#ORD-004", customer: "Sarah Wilson", items: "1x Salad, 1x Juice", amount: "$12.25", status: "preparing" },
    { id: "#ORD-005", customer: "Tom Brown", items: "2x Pasta", amount: "$28.00", status: "ready" },
  ]

  const order = orders[index]
  const statusColors = {
    preparing: "neon-orange",
    ready: "neon-blue",
    delivered: "neon-green",
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
      className="flex items-center justify-between p-4 bg-cyber-black/50 rounded-xl hover:bg-cyber-black/70 transition-all duration-300"
    >
      <div className="flex-1">
        <div className="flex items-center gap-3 mb-1">
          <span className="text-neon-blue font-semibold">{order.id}</span>
          <span
            className={`px-2 py-1 text-xs rounded-full bg-${statusColors[order.status]}/20 text-${statusColors[order.status]}`}
          >
            {order.status}
          </span>
        </div>
        <p className="text-white font-medium">{order.customer}</p>
        <p className="text-gray-400 text-sm">{order.items}</p>
      </div>
      <div className="text-right">
        <p className="text-neon-green font-bold">{order.amount}</p>
        <p className="text-gray-400 text-sm">2 min ago</p>
      </div>
    </motion.div>
  )
}

const QuickActionButton = ({ icon, label, color }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.02, x: 5 }}
      whileTap={{ scale: 0.98 }}
      className={`w-full flex items-center gap-3 p-3 bg-cyber-black/50 rounded-xl 
                 hover:bg-${color}/10 hover:border-${color}/30 border border-transparent 
                 transition-all duration-300 text-left`}
    >
      <span className="text-xl">{icon}</span>
      <span className={`text-white hover:text-${color} transition-colors duration-300`}>{label}</span>
    </motion.button>
  )
}

const PerformanceMetric = ({ label, value, max, color, suffix }) => {
  const percentage = (value / max) * 100

  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <span className="text-gray-300 text-sm">{label}</span>
        <span className={`text-${color} font-semibold`}>
          {value}
          {suffix}
        </span>
      </div>
      <div className="w-full bg-cyber-black/50 rounded-full h-2">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ delay: 0.8, duration: 1 }}
          className={`h-2 bg-gradient-to-r from-${color} to-${color}/60 rounded-full neon-glow`}
        />
      </div>
    </div>
  )
}

export default Dashboard
