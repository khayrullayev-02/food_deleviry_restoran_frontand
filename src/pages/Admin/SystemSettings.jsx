"use client"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Navbar } from "../../components/Navbar"
import { NeonButton } from "../../components/NeonButton"
import { LoadingSpinner } from "../../components/LoadingSpinner"

const SystemSettings = () => {
  const [settings, setSettings] = useState({
    general: {
      siteName: "NeonEats",
      siteDescription: "Futuristic Food Delivery Platform",
      maintenanceMode: false,
      allowRegistration: true,
      emailVerificationRequired: true,
    },
    delivery: {
      defaultDeliveryFee: 2.99,
      freeDeliveryThreshold: 25.0,
      maxDeliveryRadius: 15,
      estimatedDeliveryTime: 30,
      courierCommissionRate: 15,
    },
    payment: {
      stripeEnabled: true,
      paypalEnabled: false,
      cashOnDeliveryEnabled: true,
      minimumOrderAmount: 10.0,
      processingFee: 0.3,
    },
    notifications: {
      emailNotifications: true,
      smsNotifications: false,
      pushNotifications: true,
      orderUpdates: true,
      promotionalEmails: true,
    },
    security: {
      twoFactorAuth: false,
      sessionTimeout: 24,
      maxLoginAttempts: 5,
      passwordMinLength: 8,
      requireStrongPassword: true,
    },
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [activeTab, setActiveTab] = useState("general")

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    // Mock API call
    setTimeout(() => {
      setLoading(false)
    }, 1000)
  }

  const handleSettingChange = (category, key, value) => {
    setSettings((prev) => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value,
      },
    }))
  }

  const saveSettings = async () => {
    setSaving(true)
    // Mock API call
    setTimeout(() => {
      setSaving(false)
      alert("Settings saved successfully!")
    }, 1500)
  }

  const tabs = [
    { id: "general", label: "General", icon: "⚙️" },
    { id: "delivery", label: "Delivery", icon: "🚗" },
    { id: "payment", label: "Payment", icon: "💳" },
    { id: "notifications", label: "Notifications", icon: "🔔" },
    { id: "security", label: "Security", icon: "🔒" },
  ]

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
              <h1 className="text-4xl font-bold text-neon-purple neon-text mb-2">System Settings</h1>
              <p className="text-gray-400">Configure your platform settings and preferences</p>
            </div>

            <div className="flex items-center gap-4 mt-4 md:mt-0">
              <NeonButton onClick={saveSettings} disabled={saving}>
                {saving ? "Saving..." : "Save Changes"}
              </NeonButton>
              <NeonButton variant="outline">Reset to Defaults</NeonButton>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Navigation */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-1"
            >
              <div className="bg-cyber-dark/80 backdrop-blur-lg border border-white/10 rounded-2xl p-6">
                <h2 className="text-xl font-bold text-white mb-6">Settings Categories</h2>
                <nav className="space-y-2">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all duration-300 ${
                        activeTab === tab.id
                          ? "bg-neon-purple/20 border border-neon-purple text-neon-purple"
                          : "text-gray-400 hover:text-white hover:bg-cyber-black/50"
                      }`}
                    >
                      <span className="text-lg">{tab.icon}</span>
                      <span className="font-medium">{tab.label}</span>
                    </button>
                  ))}
                </nav>
              </div>
            </motion.div>

            {/* Settings Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="lg:col-span-3"
            >
              <div className="bg-cyber-dark/80 backdrop-blur-lg border border-white/10 rounded-2xl p-8">
                {/* General Settings */}
                {activeTab === "general" && (
                  <div>
                    <h2 className="text-2xl font-bold text-neon-purple neon-text mb-6">General Settings</h2>
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Site Name</label>
                        <input
                          type="text"
                          value={settings.general.siteName}
                          onChange={(e) => handleSettingChange("general", "siteName", e.target.value)}
                          className="w-full bg-cyber-black/50 border border-white/20 rounded-lg px-4 py-3 text-white focus:border-neon-purple focus:outline-none transition-all duration-300"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Site Description</label>
                        <textarea
                          value={settings.general.siteDescription}
                          onChange={(e) => handleSettingChange("general", "siteDescription", e.target.value)}
                          rows={3}
                          className="w-full bg-cyber-black/50 border border-white/20 rounded-lg px-4 py-3 text-white focus:border-neon-purple focus:outline-none transition-all duration-300"
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="flex items-center justify-between p-4 bg-cyber-black/50 rounded-lg">
                          <div>
                            <h3 className="text-white font-medium">Maintenance Mode</h3>
                            <p className="text-gray-400 text-sm">Temporarily disable the platform</p>
                          </div>
                          <motion.button
                            whileTap={{ scale: 0.95 }}
                            onClick={() =>
                              handleSettingChange("general", "maintenanceMode", !settings.general.maintenanceMode)
                            }
                            className={`w-12 h-6 rounded-full relative transition-all duration-300 ${
                              settings.general.maintenanceMode
                                ? "bg-neon-purple/20 border border-neon-purple"
                                : "bg-gray-600 border border-gray-500"
                            }`}
                          >
                            <div
                              className={`w-5 h-5 rounded-full absolute top-0.5 transition-transform duration-300 ${
                                settings.general.maintenanceMode
                                  ? "bg-neon-purple transform translate-x-5"
                                  : "bg-gray-400 left-0.5"
                              }`}
                            />
                          </motion.button>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-cyber-black/50 rounded-lg">
                          <div>
                            <h3 className="text-white font-medium">Allow Registration</h3>
                            <p className="text-gray-400 text-sm">Enable new user registrations</p>
                          </div>
                          <motion.button
                            whileTap={{ scale: 0.95 }}
                            onClick={() =>
                              handleSettingChange("general", "allowRegistration", !settings.general.allowRegistration)
                            }
                            className={`w-12 h-6 rounded-full relative transition-all duration-300 ${
                              settings.general.allowRegistration
                                ? "bg-neon-green/20 border border-neon-green"
                                : "bg-gray-600 border border-gray-500"
                            }`}
                          >
                            <div
                              className={`w-5 h-5 rounded-full absolute top-0.5 transition-transform duration-300 ${
                                settings.general.allowRegistration
                                  ? "bg-neon-green transform translate-x-5"
                                  : "bg-gray-400 left-0.5"
                              }`}
                            />
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Delivery Settings */}
                {activeTab === "delivery" && (
                  <div>
                    <h2 className="text-2xl font-bold text-neon-purple neon-text mb-6">Delivery Settings</h2>
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-400 mb-2">
                            Default Delivery Fee ($)
                          </label>
                          <input
                            type="number"
                            step="0.01"
                            value={settings.delivery.defaultDeliveryFee}
                            onChange={(e) =>
                              handleSettingChange("delivery", "defaultDeliveryFee", Number.parseFloat(e.target.value))
                            }
                            className="w-full bg-cyber-black/50 border border-white/20 rounded-lg px-4 py-3 text-white focus:border-neon-purple focus:outline-none transition-all duration-300"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-400 mb-2">
                            Free Delivery Threshold ($)
                          </label>
                          <input
                            type="number"
                            step="0.01"
                            value={settings.delivery.freeDeliveryThreshold}
                            onChange={(e) =>
                              handleSettingChange(
                                "delivery",
                                "freeDeliveryThreshold",
                                Number.parseFloat(e.target.value),
                              )
                            }
                            className="w-full bg-cyber-black/50 border border-white/20 rounded-lg px-4 py-3 text-white focus:border-neon-purple focus:outline-none transition-all duration-300"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-400 mb-2">
                            Max Delivery Radius (km)
                          </label>
                          <input
                            type="number"
                            value={settings.delivery.maxDeliveryRadius}
                            onChange={(e) =>
                              handleSettingChange("delivery", "maxDeliveryRadius", Number.parseInt(e.target.value))
                            }
                            className="w-full bg-cyber-black/50 border border-white/20 rounded-lg px-4 py-3 text-white focus:border-neon-purple focus:outline-none transition-all duration-300"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-400 mb-2">
                            Estimated Delivery Time (min)
                          </label>
                          <input
                            type="number"
                            value={settings.delivery.estimatedDeliveryTime}
                            onChange={(e) =>
                              handleSettingChange("delivery", "estimatedDeliveryTime", Number.parseInt(e.target.value))
                            }
                            className="w-full bg-cyber-black/50 border border-white/20 rounded-lg px-4 py-3 text-white focus:border-neon-purple focus:outline-none transition-all duration-300"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Payment Settings */}
                {activeTab === "payment" && (
                  <div>
                    <h2 className="text-2xl font-bold text-neon-purple neon-text mb-6">Payment Settings</h2>
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="flex items-center justify-between p-4 bg-cyber-black/50 rounded-lg">
                          <div>
                            <h3 className="text-white font-medium">Stripe</h3>
                            <p className="text-gray-400 text-sm">Credit/Debit Cards</p>
                          </div>
                          <motion.button
                            whileTap={{ scale: 0.95 }}
                            onClick={() =>
                              handleSettingChange("payment", "stripeEnabled", !settings.payment.stripeEnabled)
                            }
                            className={`w-12 h-6 rounded-full relative transition-all duration-300 ${
                              settings.payment.stripeEnabled
                                ? "bg-neon-green/20 border border-neon-green"
                                : "bg-gray-600 border border-gray-500"
                            }`}
                          >
                            <div
                              className={`w-5 h-5 rounded-full absolute top-0.5 transition-transform duration-300 ${
                                settings.payment.stripeEnabled
                                  ? "bg-neon-green transform translate-x-5"
                                  : "bg-gray-400 left-0.5"
                              }`}
                            />
                          </motion.button>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-cyber-black/50 rounded-lg">
                          <div>
                            <h3 className="text-white font-medium">PayPal</h3>
                            <p className="text-gray-400 text-sm">PayPal payments</p>
                          </div>
                          <motion.button
                            whileTap={{ scale: 0.95 }}
                            onClick={() =>
                              handleSettingChange("payment", "paypalEnabled", !settings.payment.paypalEnabled)
                            }
                            className={`w-12 h-6 rounded-full relative transition-all duration-300 ${
                              settings.payment.paypalEnabled
                                ? "bg-neon-green/20 border border-neon-green"
                                : "bg-gray-600 border border-gray-500"
                            }`}
                          >
                            <div
                              className={`w-5 h-5 rounded-full absolute top-0.5 transition-transform duration-300 ${
                                settings.payment.paypalEnabled
                                  ? "bg-neon-green transform translate-x-5"
                                  : "bg-gray-400 left-0.5"
                              }`}
                            />
                          </motion.button>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-cyber-black/50 rounded-lg">
                          <div>
                            <h3 className="text-white font-medium">Cash on Delivery</h3>
                            <p className="text-gray-400 text-sm">Pay on delivery</p>
                          </div>
                          <motion.button
                            whileTap={{ scale: 0.95 }}
                            onClick={() =>
                              handleSettingChange(
                                "payment",
                                "cashOnDeliveryEnabled",
                                !settings.payment.cashOnDeliveryEnabled,
                              )
                            }
                            className={`w-12 h-6 rounded-full relative transition-all duration-300 ${
                              settings.payment.cashOnDeliveryEnabled
                                ? "bg-neon-green/20 border border-neon-green"
                                : "bg-gray-600 border border-gray-500"
                            }`}
                          >
                            <div
                              className={`w-5 h-5 rounded-full absolute top-0.5 transition-transform duration-300 ${
                                settings.payment.cashOnDeliveryEnabled
                                  ? "bg-neon-green transform translate-x-5"
                                  : "bg-gray-400 left-0.5"
                              }`}
                            />
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Notifications Settings */}
                {activeTab === "notifications" && (
                  <div>
                    <h2 className="text-2xl font-bold text-neon-purple neon-text mb-6">Notification Settings</h2>
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {Object.entries(settings.notifications).map(([key, value]) => (
                          <div key={key} className="flex items-center justify-between p-4 bg-cyber-black/50 rounded-lg">
                            <div>
                              <h3 className="text-white font-medium capitalize">{key.replace(/([A-Z])/g, " $1")}</h3>
                              <p className="text-gray-400 text-sm">
                                Enable {key.replace(/([A-Z])/g, " $1").toLowerCase()}
                              </p>
                            </div>
                            <motion.button
                              whileTap={{ scale: 0.95 }}
                              onClick={() => handleSettingChange("notifications", key, !value)}
                              className={`w-12 h-6 rounded-full relative transition-all duration-300 ${
                                value
                                  ? "bg-neon-green/20 border border-neon-green"
                                  : "bg-gray-600 border border-gray-500"
                              }`}
                            >
                              <div
                                className={`w-5 h-5 rounded-full absolute top-0.5 transition-transform duration-300 ${
                                  value ? "bg-neon-green transform translate-x-5" : "bg-gray-400 left-0.5"
                                }`}
                              />
                            </motion.button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Security Settings */}
                {activeTab === "security" && (
                  <div>
                    <h2 className="text-2xl font-bold text-neon-purple neon-text mb-6">Security Settings</h2>
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-400 mb-2">
                            Session Timeout (hours)
                          </label>
                          <input
                            type="number"
                            value={settings.security.sessionTimeout}
                            onChange={(e) =>
                              handleSettingChange("security", "sessionTimeout", Number.parseInt(e.target.value))
                            }
                            className="w-full bg-cyber-black/50 border border-white/20 rounded-lg px-4 py-3 text-white focus:border-neon-purple focus:outline-none transition-all duration-300"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-400 mb-2">Max Login Attempts</label>
                          <input
                            type="number"
                            value={settings.security.maxLoginAttempts}
                            onChange={(e) =>
                              handleSettingChange("security", "maxLoginAttempts", Number.parseInt(e.target.value))
                            }
                            className="w-full bg-cyber-black/50 border border-white/20 rounded-lg px-4 py-3 text-white focus:border-neon-purple focus:outline-none transition-all duration-300"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="flex items-center justify-between p-4 bg-cyber-black/50 rounded-lg">
                          <div>
                            <h3 className="text-white font-medium">Two-Factor Authentication</h3>
                            <p className="text-gray-400 text-sm">Require 2FA for admin accounts</p>
                          </div>
                          <motion.button
                            whileTap={{ scale: 0.95 }}
                            onClick={() =>
                              handleSettingChange("security", "twoFactorAuth", !settings.security.twoFactorAuth)
                            }
                            className={`w-12 h-6 rounded-full relative transition-all duration-300 ${
                              settings.security.twoFactorAuth
                                ? "bg-neon-green/20 border border-neon-green"
                                : "bg-gray-600 border border-gray-500"
                            }`}
                          >
                            <div
                              className={`w-5 h-5 rounded-full absolute top-0.5 transition-transform duration-300 ${
                                settings.security.twoFactorAuth
                                  ? "bg-neon-green transform translate-x-5"
                                  : "bg-gray-400 left-0.5"
                              }`}
                            />
                          </motion.button>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-cyber-black/50 rounded-lg">
                          <div>
                            <h3 className="text-white font-medium">Strong Password Required</h3>
                            <p className="text-gray-400 text-sm">Enforce strong password policy</p>
                          </div>
                          <motion.button
                            whileTap={{ scale: 0.95 }}
                            onClick={() =>
                              handleSettingChange(
                                "security",
                                "requireStrongPassword",
                                !settings.security.requireStrongPassword,
                              )
                            }
                            className={`w-12 h-6 rounded-full relative transition-all duration-300 ${
                              settings.security.requireStrongPassword
                                ? "bg-neon-green/20 border border-neon-green"
                                : "bg-gray-600 border border-gray-500"
                            }`}
                          >
                            <div
                              className={`w-5 h-5 rounded-full absolute top-0.5 transition-transform duration-300 ${
                                settings.security.requireStrongPassword
                                  ? "bg-neon-green transform translate-x-5"
                                  : "bg-gray-400 left-0.5"
                              }`}
                            />
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SystemSettings
