"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { api } from "../../api"
import { Navbar } from "../../components/Navbar"

const UsersRestaurants = () => {
  const [activeTab, setActiveTab] = useState("users")
  const [users, setUsers] = useState([])
  const [restaurants, setRestaurants] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (activeTab === "users") {
      fetchUsers()
    } else {
      fetchRestaurants()
    }
  }, [activeTab])

  const fetchUsers = async () => {
    try {
      setLoading(true)
      const response = await api.get("/admin/users")
      setUsers(response.data)
    } catch (error) {
      console.error("Error fetching users:", error)
    } finally {
      setLoading(false)
    }
  }

  const fetchRestaurants = async () => {
    try {
      setLoading(true)
      const response = await api.get("/admin/restaurants")
      setRestaurants(response.data)
    } catch (error) {
      console.error("Error fetching restaurants:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleUserAction = async (userId, action) => {
    try {
      await api.post(`/admin/users/${userId}/${action}`)
      fetchUsers()
    } catch (error) {
      console.error(`Error ${action} user:`, error)
    }
  }

  const handleRestaurantAction = async (restaurantId, action) => {
    try {
      await api.post(`/admin/restaurants/${restaurantId}/${action}`)
      fetchRestaurants()
    } catch (error) {
      console.error(`Error ${action} restaurant:`, error)
    }
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <div className="container mx-auto px-4 py-8 pt-24">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Foydalanuvchilar va Restoranlar
          </h1>

          {/* Tabs */}
          <div className="flex justify-center mb-8">
            <div className="bg-gray-900/50 backdrop-blur-sm rounded-full p-1 border border-cyan-500/30">
              {["users", "restaurants"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-8 py-3 rounded-full transition-all duration-300 ${
                    activeTab === tab
                      ? "bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-lg shadow-cyan-500/25"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {tab === "users" ? "Foydalanuvchilar" : "Restoranlar"}
                </button>
              ))}
            </div>
          </div>

          {/* Users Tab */}
          {activeTab === "users" && (
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              {loading ? (
                <div className="flex justify-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400"></div>
                </div>
              ) : (
                <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-800/50">
                        <tr>
                          <th className="px-6 py-4 text-left text-cyan-400">ID</th>
                          <th className="px-6 py-4 text-left text-cyan-400">Ism</th>
                          <th className="px-6 py-4 text-left text-cyan-400">Email</th>
                          <th className="px-6 py-4 text-left text-cyan-400">Rol</th>
                          <th className="px-6 py-4 text-left text-cyan-400">Holat</th>
                          <th className="px-6 py-4 text-left text-cyan-400">Ro'yxatdan o'tgan</th>
                          <th className="px-6 py-4 text-left text-cyan-400">Amallar</th>
                        </tr>
                      </thead>
                      <tbody>
                        {users.map((user, index) => (
                          <motion.tr
                            key={user.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="border-t border-gray-700/50 hover:bg-gray-800/30 transition-colors"
                          >
                            <td className="px-6 py-4 text-gray-300">#{user.id}</td>
                            <td className="px-6 py-4">
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 flex items-center justify-center text-sm font-bold">
                                  {user.name?.charAt(0)?.toUpperCase()}
                                </div>
                                <span className="text-white">{user.name}</span>
                              </div>
                            </td>
                            <td className="px-6 py-4 text-gray-300">{user.email}</td>
                            <td className="px-6 py-4">
                              <span
                                className={`px-2 py-1 rounded-full text-xs font-medium ${
                                  user.role === "admin"
                                    ? "bg-red-500/20 text-red-400"
                                    : user.role === "owner"
                                      ? "bg-purple-500/20 text-purple-400"
                                      : user.role === "courier"
                                        ? "bg-blue-500/20 text-blue-400"
                                        : "bg-green-500/20 text-green-400"
                                }`}
                              >
                                {user.role}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <span
                                className={`px-2 py-1 rounded-full text-xs font-medium ${
                                  user.status === "active"
                                    ? "bg-green-500/20 text-green-400"
                                    : user.status === "suspended"
                                      ? "bg-yellow-500/20 text-yellow-400"
                                      : "bg-red-500/20 text-red-400"
                                }`}
                              >
                                {user.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-gray-400">{user.created_at}</td>
                            <td className="px-6 py-4">
                              <div className="flex space-x-2">
                                {user.status === "active" ? (
                                  <button
                                    onClick={() => handleUserAction(user.id, "suspend")}
                                    className="px-3 py-1 bg-yellow-600 hover:bg-yellow-700 rounded-lg text-xs transition-colors"
                                  >
                                    To'xtatish
                                  </button>
                                ) : (
                                  <button
                                    onClick={() => handleUserAction(user.id, "activate")}
                                    className="px-3 py-1 bg-green-600 hover:bg-green-700 rounded-lg text-xs transition-colors"
                                  >
                                    Faollashtirish
                                  </button>
                                )}
                                <button
                                  onClick={() => handleUserAction(user.id, "delete")}
                                  className="px-3 py-1 bg-red-600 hover:bg-red-700 rounded-lg text-xs transition-colors"
                                >
                                  O'chirish
                                </button>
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
          )}

          {/* Restaurants Tab */}
          {activeTab === "restaurants" && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              {loading ? (
                <div className="flex justify-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400"></div>
                </div>
              ) : (
                <div className="grid gap-6">
                  {restaurants.map((restaurant, index) => (
                    <motion.div
                      key={restaurant.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300"
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex space-x-4">
                          <div className="w-16 h-16 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-500 flex items-center justify-center text-2xl">
                            🍽️
                          </div>
                          <div>
                            <h3 className="text-xl font-semibold text-white mb-1">{restaurant.name}</h3>
                            <p className="text-gray-400 mb-2">{restaurant.address}</p>
                            <div className="flex items-center space-x-4 text-sm">
                              <span className="text-yellow-400">⭐ {restaurant.rating}</span>
                              <span className="text-gray-400">📦 {restaurant.total_orders} buyurtma</span>
                              <span className="text-green-400">💰 {restaurant.revenue?.toLocaleString()} so'm</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col items-end space-y-2">
                          <span
                            className={`px-3 py-1 rounded-full text-sm font-medium ${
                              restaurant.status === "active"
                                ? "bg-green-500/20 text-green-400"
                                : restaurant.status === "pending"
                                  ? "bg-yellow-500/20 text-yellow-400"
                                  : "bg-red-500/20 text-red-400"
                            }`}
                          >
                            {restaurant.status}
                          </span>
                          <div className="flex space-x-2">
                            {restaurant.status === "pending" && (
                              <button
                                onClick={() => handleRestaurantAction(restaurant.id, "approve")}
                                className="px-3 py-1 bg-green-600 hover:bg-green-700 rounded-lg text-xs transition-colors"
                              >
                                Tasdiqlash
                              </button>
                            )}
                            {restaurant.status === "active" ? (
                              <button
                                onClick={() => handleRestaurantAction(restaurant.id, "suspend")}
                                className="px-3 py-1 bg-yellow-600 hover:bg-yellow-700 rounded-lg text-xs transition-colors"
                              >
                                To'xtatish
                              </button>
                            ) : (
                              <button
                                onClick={() => handleRestaurantAction(restaurant.id, "activate")}
                                className="px-3 py-1 bg-green-600 hover:bg-green-700 rounded-lg text-xs transition-colors"
                              >
                                Faollashtirish
                              </button>
                            )}
                            <button
                              onClick={() => handleRestaurantAction(restaurant.id, "delete")}
                              className="px-3 py-1 bg-red-600 hover:bg-red-700 rounded-lg text-xs transition-colors"
                            >
                              O'chirish
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  )
}

export default UsersRestaurants
