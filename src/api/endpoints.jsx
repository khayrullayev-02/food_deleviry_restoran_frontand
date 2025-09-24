import api from "./index"

// Auth endpoints
export const authAPI = {
  login: async (credentials) => {
    const response = await api.post("/api/auth/login/", credentials)
    return response.data
  },

  register: async (userData) => {
    const response = await api.post("/api/auth/register/", userData)
    return response.data
  },

  logout: async () => {
    const response = await api.post("/api/auth/logout/")
    return response.data
  },

  getProfile: async () => {
    const response = await api.get("/api/auth/me/")
    return response.data
  },

  updateProfile: async (userData) => {
    const response = await api.patch("/api/auth/me/", userData)
    return response.data
  },
}

// Restaurant endpoints
export const restaurantAPI = {
  getAll: async (params = {}) => {
    const response = await api.get("/api/restaurants/", { params })
    return response.data
  },

  getById: async (id) => {
    const response = await api.get(`/api/restaurants/${id}/`)
    return response.data
  },

  getMenu: async (restaurantId) => {
    const response = await api.get(`/api/restaurants/${restaurantId}/menu/`)
    return response.data
  },
}

// Order endpoints
export const orderAPI = {
  create: async (orderData) => {
    const response = await api.post("/api/orders/", orderData)
    return response.data
  },

  getMyOrders: async () => {
    const response = await api.get("/api/orders/me/")
    return response.data
  },

  getById: async (id) => {
    const response = await api.get(`/api/orders/${id}/`)
    return response.data
  },

  updateStatus: async (id, status) => {
    const response = await api.patch(`/api/orders/${id}/`, { status })
    return response.data
  },
}

// Owner endpoints
export const ownerAPI = {
  getDashboard: async () => {
    const response = await api.get("/api/owner/dashboard/")
    return response.data
  },

  getOrders: async (restaurantId) => {
    const response = await api.get(`/api/orders/?restaurant_id=${restaurantId}`)
    return response.data
  },

  getSalesAnalytics: async (restaurantId, period) => {
    const response = await api.get(`/api/analytics/sales/?restaurant_id=${restaurantId}&period=${period}`)
    return response.data
  },
}

// Courier endpoints
export const courierAPI = {
  getAssignedOrders: async () => {
    const response = await api.get("/api/deliveries/")
    return response.data
  },

  updateLocation: async (location) => {
    const response = await api.patch("/api/courier/location/", location)
    return response.data
  },
}

// Admin endpoints
export const adminAPI = {
  getUsers: async () => {
    const response = await api.get("/api/admin/users/")
    return response.data
  },

  getRestaurants: async () => {
    const response = await api.get("/api/admin/restaurants/")
    return response.data
  },

  getAllOrders: async () => {
    const response = await api.get("/api/admin/orders/")
    return response.data
  },

  getAnalytics: async () => {
    const response = await api.get("/api/admin/analytics/")
    return response.data
  },

  checkFraud: async (orderId) => {
    const response = await api.get(`/api/ai/fraud/check/${orderId}/`)
    return response.data
  },
}
