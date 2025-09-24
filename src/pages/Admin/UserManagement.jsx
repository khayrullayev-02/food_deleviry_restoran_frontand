"use client"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Navbar } from "../../components/Navbar"
import { NeonButton } from "../../components/NeonButton"
import { LoadingSpinner } from "../../components/LoadingSpinner"

const UserManagement = () => {
  const [users, setUsers] = useState([])
  const [filteredUsers, setFilteredUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterRole, setFilterRole] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")
  const [selectedUsers, setSelectedUsers] = useState([])
  const [showUserModal, setShowUserModal] = useState(false)
  const [selectedUser, setSelectedUser] = useState(null)

  useEffect(() => {
    fetchUsers()
  }, [])

  useEffect(() => {
    filterUsers()
  }, [users, searchTerm, filterRole, filterStatus])

  const fetchUsers = async () => {
    // Mock data for demo
    setTimeout(() => {
      const mockUsers = [
        {
          id: 1,
          name: "John Doe",
          email: "john@example.com",
          role: "customer",
          status: "active",
          joinDate: new Date("2024-01-15"),
          lastActive: new Date("2024-03-20"),
          totalOrders: 23,
          totalSpent: 456.78,
          avatar: "/diverse-user-avatars.png",
        },
        {
          id: 2,
          name: "Pizza Palace",
          email: "owner@pizzapalace.com",
          role: "restaurant_owner",
          status: "active",
          joinDate: new Date("2024-02-01"),
          lastActive: new Date("2024-03-21"),
          totalOrders: 145,
          totalSpent: 0,
          avatar: "/restaurant-logo.png",
        },
        {
          id: 3,
          name: "Mike Johnson",
          email: "mike@courier.com",
          role: "courier",
          status: "active",
          joinDate: new Date("2024-02-15"),
          lastActive: new Date("2024-03-21"),
          totalOrders: 89,
          totalSpent: 0,
          avatar: "/courier-avatar.jpg",
        },
        {
          id: 4,
          name: "Sarah Wilson",
          email: "sarah@example.com",
          role: "customer",
          status: "suspended",
          joinDate: new Date("2024-01-20"),
          lastActive: new Date("2024-03-10"),
          totalOrders: 5,
          totalSpent: 67.45,
          avatar: "/diverse-user-avatars.png",
        },
        {
          id: 5,
          name: "Burger King",
          email: "admin@burgerking.com",
          role: "restaurant_owner",
          status: "pending",
          joinDate: new Date("2024-03-18"),
          lastActive: new Date("2024-03-18"),
          totalOrders: 0,
          totalSpent: 0,
          avatar: "/restaurant-logo.png",
        },
      ]
      setUsers(mockUsers)
      setLoading(false)
    }, 1000)
  }

  const filterUsers = () => {
    let filtered = users

    if (searchTerm) {
      filtered = filtered.filter(
        (user) =>
          user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.email.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (filterRole !== "all") {
      filtered = filtered.filter((user) => user.role === filterRole)
    }

    if (filterStatus !== "all") {
      filtered = filtered.filter((user) => user.status === filterStatus)
    }

    setFilteredUsers(filtered)
  }

  const handleUserAction = (userId, action) => {
    setUsers(
      users.map((user) => {
        if (user.id === userId) {
          switch (action) {
            case "activate":
              return { ...user, status: "active" }
            case "suspend":
              return { ...user, status: "suspended" }
            case "approve":
              return { ...user, status: "active" }
            default:
              return user
          }
        }
        return user
      }),
    )
  }

  const handleBulkAction = (action) => {
    if (selectedUsers.length === 0) return

    setUsers(
      users
        .map((user) => {
          if (selectedUsers.includes(user.id)) {
            switch (action) {
              case "activate":
                return { ...user, status: "active" }
              case "suspend":
                return { ...user, status: "suspended" }
              case "delete":
                return null
              default:
                return user
            }
          }
          return user
        })
        .filter(Boolean),
    )

    setSelectedUsers([])
  }

  const toggleUserSelection = (userId) => {
    setSelectedUsers((prev) => (prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId]))
  }

  const getRoleColor = (role) => {
    switch (role) {
      case "customer":
        return "text-neon-blue"
      case "restaurant_owner":
        return "text-neon-green"
      case "courier":
        return "text-neon-purple"
      case "admin":
        return "text-yellow-400"
      default:
        return "text-white"
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "text-neon-green"
      case "suspended":
        return "text-red-400"
      case "pending":
        return "text-yellow-400"
      default:
        return "text-gray-400"
    }
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case "active":
        return "🟢"
      case "suspended":
        return "🔴"
      case "pending":
        return "🟡"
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
              <h1 className="text-4xl font-bold text-neon-green neon-text mb-2">User Management</h1>
              <p className="text-gray-400">Manage users, restaurants, and couriers</p>
            </div>

            <div className="flex items-center gap-4 mt-4 md:mt-0">
              <NeonButton>Add User</NeonButton>
              <NeonButton variant="outline">Export Data</NeonButton>
            </div>
          </motion.div>

          {/* Filters and Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-cyber-dark/80 backdrop-blur-lg border border-white/10 rounded-2xl p-6 mb-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Search Users</label>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search by name or email..."
                  className="w-full bg-cyber-black/50 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-neon-blue focus:outline-none transition-all duration-300"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Role</label>
                <select
                  value={filterRole}
                  onChange={(e) => setFilterRole(e.target.value)}
                  className="w-full bg-cyber-black/50 border border-white/20 rounded-lg px-4 py-3 text-white focus:border-neon-blue focus:outline-none transition-all duration-300"
                >
                  <option value="all">All Roles</option>
                  <option value="customer">Customer</option>
                  <option value="restaurant_owner">Restaurant Owner</option>
                  <option value="courier">Courier</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Status</label>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="w-full bg-cyber-black/50 border border-white/20 rounded-lg px-4 py-3 text-white focus:border-neon-blue focus:outline-none transition-all duration-300"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="suspended">Suspended</option>
                  <option value="pending">Pending</option>
                </select>
              </div>
              <div className="flex items-end">
                <NeonButton className="w-full">Apply Filters</NeonButton>
              </div>
            </div>
          </motion.div>

          {/* Bulk Actions */}
          {selectedUsers.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-neon-blue/10 border border-neon-blue/30 rounded-lg p-4 mb-6"
            >
              <div className="flex items-center justify-between">
                <span className="text-neon-blue font-medium">{selectedUsers.length} user(s) selected</span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleBulkAction("activate")}
                    className="px-4 py-2 bg-neon-green/20 border border-neon-green text-neon-green rounded-lg hover:bg-neon-green/30 transition-all duration-300"
                  >
                    Activate
                  </button>
                  <button
                    onClick={() => handleBulkAction("suspend")}
                    className="px-4 py-2 bg-red-500/20 border border-red-500 text-red-400 rounded-lg hover:bg-red-500/30 transition-all duration-300"
                  >
                    Suspend
                  </button>
                  <button
                    onClick={() => handleBulkAction("delete")}
                    className="px-4 py-2 bg-red-600/20 border border-red-600 text-red-400 rounded-lg hover:bg-red-600/30 transition-all duration-300"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* Users Table */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-cyber-dark/80 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-cyber-black/50">
                  <tr>
                    <th className="px-6 py-4 text-left">
                      <input
                        type="checkbox"
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedUsers(filteredUsers.map((user) => user.id))
                          } else {
                            setSelectedUsers([])
                          }
                        }}
                        className="w-4 h-4 text-neon-blue bg-cyber-black border-gray-600 rounded focus:ring-neon-blue"
                      />
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-400 uppercase tracking-wider">
                      User
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-400 uppercase tracking-wider">
                      Role
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-400 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-400 uppercase tracking-wider">
                      Join Date
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-400 uppercase tracking-wider">
                      Activity
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-400 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {filteredUsers.map((user, index) => (
                    <motion.tr
                      key={user.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="hover:bg-cyber-black/30 transition-all duration-300"
                    >
                      <td className="px-6 py-4">
                        <input
                          type="checkbox"
                          checked={selectedUsers.includes(user.id)}
                          onChange={() => toggleUserSelection(user.id)}
                          className="w-4 h-4 text-neon-blue bg-cyber-black border-gray-600 rounded focus:ring-neon-blue"
                        />
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-4">
                          <img
                            src={user.avatar || "/placeholder.svg"}
                            alt={user.name}
                            className="w-10 h-10 rounded-full border-2 border-white/20"
                          />
                          <div>
                            <div className="text-white font-medium">{user.name}</div>
                            <div className="text-gray-400 text-sm">{user.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`${getRoleColor(user.role)} font-medium capitalize`}>
                          {user.role.replace("_", " ")}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span>{getStatusBadge(user.status)}</span>
                          <span className={`${getStatusColor(user.status)} font-medium capitalize`}>{user.status}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-400">{user.joinDate.toLocaleDateString()}</td>
                      <td className="px-6 py-4">
                        <div className="text-sm">
                          <div className="text-white">Orders: {user.totalOrders}</div>
                          {user.role === "customer" && <div className="text-gray-400">Spent: ${user.totalSpent}</div>}
                          <div className="text-gray-400">Last: {user.lastActive.toLocaleDateString()}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              setSelectedUser(user)
                              setShowUserModal(true)
                            }}
                            className="px-3 py-1 bg-neon-blue/20 border border-neon-blue text-neon-blue rounded hover:bg-neon-blue/30 transition-all duration-300 text-sm"
                          >
                            View
                          </button>
                          {user.status === "active" ? (
                            <button
                              onClick={() => handleUserAction(user.id, "suspend")}
                              className="px-3 py-1 bg-red-500/20 border border-red-500 text-red-400 rounded hover:bg-red-500/30 transition-all duration-300 text-sm"
                            >
                              Suspend
                            </button>
                          ) : user.status === "suspended" ? (
                            <button
                              onClick={() => handleUserAction(user.id, "activate")}
                              className="px-3 py-1 bg-neon-green/20 border border-neon-green text-neon-green rounded hover:bg-neon-green/30 transition-all duration-300 text-sm"
                            >
                              Activate
                            </button>
                          ) : (
                            <button
                              onClick={() => handleUserAction(user.id, "approve")}
                              className="px-3 py-1 bg-neon-green/20 border border-neon-green text-neon-green rounded hover:bg-neon-green/30 transition-all duration-300 text-sm"
                            >
                              Approve
                            </button>
                          )}
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-8">
            <div className="text-gray-400">
              Showing {filteredUsers.length} of {users.length} users
            </div>
            <div className="flex items-center gap-2">
              <button className="px-4 py-2 bg-cyber-dark border border-white/20 text-white rounded-lg hover:bg-cyber-black transition-all duration-300">
                Previous
              </button>
              <button className="px-4 py-2 bg-neon-blue text-white rounded-lg">1</button>
              <button className="px-4 py-2 bg-cyber-dark border border-white/20 text-white rounded-lg hover:bg-cyber-black transition-all duration-300">
                2
              </button>
              <button className="px-4 py-2 bg-cyber-dark border border-white/20 text-white rounded-lg hover:bg-cyber-black transition-all duration-300">
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserManagement
