import { create } from "zustand"
import { authAPI } from "../api/endpoints"

export const useAuthStore = create((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,

  login: async (credentials) => {
    set({ isLoading: true, error: null })
    try {
      const data = await authAPI.login(credentials)
      localStorage.setItem("access_token", data.access)
      localStorage.setItem("refresh_token", data.refresh)
      set({ user: data.user, isAuthenticated: true, isLoading: false })
      return data
    } catch (error) {
      set({ error: error.response?.data?.detail || "Login failed", isLoading: false })
      throw error
    }
  },

  register: async (userData) => {
    set({ isLoading: true, error: null })
    try {
      const data = await authAPI.register(userData)
      localStorage.setItem("access_token", data.access)
      localStorage.setItem("refresh_token", data.refresh)
      set({ user: data.user, isAuthenticated: true, isLoading: false })
      return data
    } catch (error) {
      set({ error: error.response?.data?.detail || "Registration failed", isLoading: false })
      throw error
    }
  },

  logout: async () => {
    try {
      await authAPI.logout()
    } catch (error) {
      console.error("Logout error:", error)
    } finally {
      localStorage.removeItem("access_token")
      localStorage.removeItem("refresh_token")
      set({ user: null, isAuthenticated: false, error: null })
    }
  },

  checkAuth: async () => {
    const token = localStorage.getItem("access_token")
    if (!token) return set({ isAuthenticated: false, isLoading: false })

    set({ isLoading: true })
    try {
      const user = await authAPI.getProfile()
      set({ user, isAuthenticated: true, isLoading: false })
    } catch (error) {
      localStorage.removeItem("access_token")
      localStorage.removeItem("refresh_token")
      set({ user: null, isAuthenticated: false, isLoading: false })
    }
  },
}))
  