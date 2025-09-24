"use client"

import { useState, useEffect } from "react"
import { useAuthStore, AuthProvider } from "./contexts/AuthContext"
import { ParticleBackground } from "./components/ParticleBackground"
import { LoadingSpinner } from "./components/LoadingSpinner"
import { CartProvider } from "./contexts/CartContext"

// Auth Pages
import Login from "./pages/Auth/Login"
import Register from "./pages/Auth/Register"

// Customer Pages
import Home from "./pages/Customer/Home"
import RestaurantDetail from "./pages/Customer/RestaurantDetail"
import CartCheckout from "./pages/Customer/CartCheckout"
import MyOrders from "./pages/Customer/MyOrders"
import Chat from "./pages/Customer/Chat"
import Profile from "./pages/Customer/Profile"

// Owner Pages
import Dashboard from "./pages/Owner/Dashboard"
import MenuManagement from "./pages/Owner/MenuManagement"
import OrderStatus from "./pages/Owner/OrderStatus"
import SalesAnalytics from "./pages/Owner/SalesAnalytics"

// Courier Pages
import AssignedOrders from "./pages/Courier/AssignedOrders"
import LocationSharing from "./pages/Courier/LocationSharing"
import TrackingMap from "./pages/Courier/TrackingMap"

// Admin Pages
import UsersRestaurants from "./pages/Admin/UsersRestaurants"
import OrdersMonitoring from "./pages/Admin/OrdersMonitoring"
import PaymentsOverview from "./pages/Admin/PaymentsOverview"
import PromoManagement from "./pages/Admin/PromoManagement"
import AnalyticsDashboard from "./pages/Admin/AnalyticsDashboard"
import FraudPanel from "./pages/Admin/FraudPanel"

import NotFound from "./pages/NotFound"

// Router Context
import { createContext, useContext } from "react"

const RouterContext = createContext()
export const useRouter = () => {
  const context = useContext(RouterContext)
  if (!context) throw new Error("useRouter must be used within RouterProvider")
  return context
}

const RouterProvider = ({ children }) => {
  const [currentPath, setCurrentPath] = useState("/")
  const [params, setParams] = useState({})

  useEffect(() => {
    setCurrentPath(window.location.pathname)
    const onPopState = () => setCurrentPath(window.location.pathname)
    window.addEventListener("popstate", onPopState)
    return () => window.removeEventListener("popstate", onPopState)
  }, [])

  const navigate = (path, newParams = {}) => {
    setCurrentPath(path)
    setParams(newParams)
    window.history.pushState({}, "", path)
  }

  return (
    <RouterContext.Provider value={{ currentPath, params, navigate }}>
      {children}
    </RouterContext.Provider>
  )
}

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, isAuthenticated } = useAuthStore()
  const { navigate } = useRouter()

  useEffect(() => {
    if (!isAuthenticated) navigate("/login")
    else if (allowedRoles && !allowedRoles.includes(user?.role)) navigate("/")
  }, [isAuthenticated, user, allowedRoles, navigate])

  if (!isAuthenticated) return null
  if (allowedRoles && !allowedRoles.includes(user?.role)) return null

  return children
}

function AppContent() {
  const { isLoading } = useAuthStore()
  const { currentPath } = useRouter()

  if (isLoading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <LoadingSpinner />
      </div>
    )

  const renderPage = () => {
    switch (currentPath) {
      case "/login":
        return <Login />
      case "/register":
        return <Register />

      case "/":
        return <Home />
      case "/restaurant":
        return <RestaurantDetail />
      case "/cart":
        return (
          <ProtectedRoute allowedRoles={["customer"]}>
            <CartCheckout />
          </ProtectedRoute>
        )
      case "/orders":
        return (
          <ProtectedRoute allowedRoles={["customer"]}>
            <MyOrders />
          </ProtectedRoute>
        )
      case "/chat":
        return (
          <ProtectedRoute allowedRoles={["customer", "courier"]}>
            <Chat />
          </ProtectedRoute>
        )
      case "/profile":
        return (
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        )
      case "/owner/dashboard":
        return (
          <ProtectedRoute allowedRoles={["owner"]}>
            <Dashboard />
          </ProtectedRoute>
        )
      case "/owner/menu":
        return (
          <ProtectedRoute allowedRoles={["owner"]}>
            <MenuManagement />
          </ProtectedRoute>
        )
      case "/owner/orders":
        return (
          <ProtectedRoute allowedRoles={["owner"]}>
            <OrderStatus />
          </ProtectedRoute>
        )
      case "/owner/analytics":
        return (
          <ProtectedRoute allowedRoles={["owner"]}>
            <SalesAnalytics />
          </ProtectedRoute>
        )
      case "/courier/orders":
        return (
          <ProtectedRoute allowedRoles={["courier"]}>
            <AssignedOrders />
          </ProtectedRoute>
        )
      case "/courier/location":
        return (
          <ProtectedRoute allowedRoles={["courier"]}>
            <LocationSharing />
          </ProtectedRoute>
        )
      case "/courier/tracking":
        return (
          <ProtectedRoute allowedRoles={["courier"]}>
            <TrackingMap />
          </ProtectedRoute>
        )
      case "/admin/users":
        return (
          <ProtectedRoute allowedRoles={["admin"]}>
            <UsersRestaurants />
          </ProtectedRoute>
        )
      case "/admin/orders":
        return (
          <ProtectedRoute allowedRoles={["admin"]}>
            <OrdersMonitoring />
          </ProtectedRoute>
        )
      case "/admin/payments":
        return (
          <ProtectedRoute allowedRoles={["admin"]}>
            <PaymentsOverview />
          </ProtectedRoute>
        )
      case "/admin/promos":
        return (
          <ProtectedRoute allowedRoles={["admin"]}>
            <PromoManagement />
          </ProtectedRoute>
        )
      case "/admin/analytics":
        return (
          <ProtectedRoute allowedRoles={["admin"]}>
            <AnalyticsDashboard />
          </ProtectedRoute>
        )
      case "/admin/fraud":
        return (
          <ProtectedRoute allowedRoles={["admin"]}>
            <FraudPanel />
          </ProtectedRoute>
        )

      default:
        return <NotFound />
    }
  }

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <ParticleBackground />
      <div className="cyber-grid fixed inset-0 opacity-20 pointer-events-none" />
      {renderPage()}
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <RouterProvider>
          <AppContent />
        </RouterProvider>
      </CartProvider>
    </AuthProvider>
  )
}
