"use client"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useAuthStore } from "../contexts/AuthContext"
import { useCartStore } from "../contexts/CartContext"
import { useRouter } from "../App"
import { NeonButton } from "./NeonButton"

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { user, isAuthenticated, logout } = useAuthStore()
  const { getItemCount } = useCartStore()
  const { navigate, currentPath } = useRouter()

  const handleLogout = async () => {
    await logout()
    navigate("/")
  }

  const cartItemCount = getItemCount()

  const navLinks = {
    customer: [
      { path: "/", label: "Bosh sahifa" },
      { path: "/orders", label: "Buyurtmalarim" },
      { path: "/profile", label: "Profil" },
    ],
    owner: [
      { path: "/owner/dashboard", label: "Dashboard" },
      { path: "/owner/menu", label: "Menyu" },
      { path: "/owner/orders", label: "Buyurtmalar" },
      { path: "/owner/analytics", label: "Analitika" },
    ],
    courier: [
      { path: "/courier/orders", label: "Buyurtmalar" },
      { path: "/courier/tracking", label: "Kuzatuv" },
      { path: "/courier/location", label: "Joylashuv" },
    ],
    admin: [
      { path: "/admin/users", label: "Foydalanuvchilar" },
      { path: "/admin/orders", label: "Buyurtmalar" },
      { path: "/admin/analytics", label: "Analitika" },
      { path: "/admin/fraud", label: "Xavfsizlik" },
    ],
  }

  const currentLinks = user?.role ? navLinks[user.role] || [] : []

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-lg border-b border-cyan-500/30"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex items-center">
            <button onClick={() => navigate("/")} className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg shadow-lg shadow-cyan-500/25"></div>
              <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                NeonEats
              </span>
            </button>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {currentLinks.map((link, index) => (
              <motion.div
                key={link.path}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <button
                  onClick={() => navigate(link.path)}
                  className={`px-3 py-2 text-sm font-medium transition-all duration-300 hover:text-cyan-400
                    ${
                      currentPath === link.path
                        ? "text-cyan-400 shadow-lg shadow-cyan-500/25"
                        : "text-gray-300 hover:text-cyan-400"
                    }`}
                >
                  {link.label}
                </button>
              </motion.div>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Cart (for customers) */}
            {user?.role === "customer" && (
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="relative">
                <button
                  onClick={() => navigate("/cart")}
                  className="p-2 text-gray-300 hover:text-cyan-400 transition-colors duration-300"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 6M7 13l-1.5 6m0 0h9"
                    />
                  </svg>
                  {cartItemCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-1 -right-1 bg-gradient-to-r from-pink-500 to-red-500 text-white text-xs rounded-full w-5 h-5 
                               flex items-center justify-center shadow-lg shadow-pink-500/25"
                    >
                      {cartItemCount}
                    </motion.span>
                  )}
                </button>
              </motion.div>
            )}

            {/* Auth Actions */}
            {isAuthenticated ? (
              <div className="flex items-center space-x-3">
                <span className="text-sm text-gray-300">
                  Salom, <span className="text-cyan-400">{user?.name}</span>
                </span>
                <NeonButton onClick={handleLogout} size="sm" variant="danger">
                  Chiqish
                </NeonButton>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <button onClick={() => navigate("/login")}>
                  <NeonButton size="sm">Kirish</NeonButton>
                </button>
                <button onClick={() => navigate("/register")}>
                  <NeonButton size="sm" variant="secondary">
                    Ro'yxatdan o'tish
                  </NeonButton>
                </button>
              </div>
            )}

            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-300 hover:text-cyan-400 transition-colors duration-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
                />
              </svg>
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden border-t border-cyan-500/30 mt-2 pt-4 pb-4"
            >
              <div className="flex flex-col space-y-3">
                {currentLinks.map((link) => (
                  <button
                    key={link.path}
                    onClick={() => {
                      navigate(link.path)
                      setIsMenuOpen(false)
                    }}
                    className={`px-3 py-2 text-sm font-medium transition-all duration-300 text-left
                      ${
                        currentPath === link.path
                          ? "text-cyan-400 shadow-lg shadow-cyan-500/25"
                          : "text-gray-300 hover:text-cyan-400"
                      }`}
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  )
}
