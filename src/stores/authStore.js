import { create } from "zustand"
import axios from "axios"
import { API_URL } from "../config"

export const useAuthStore = create((set) => ({
  user: null,
  isLoading: false,
  error: null,

  register: async (formData) => {
    set({ isLoading: true, error: null })
    try {
      // Backendda username kerak -> biz firstname+lastname dan yasaymiz
      const payload = {
        username: formData.firstName + "_" + formData.lastName,
        email: formData.email,
        password: formData.password,
        phone: formData.phone,
        role: formData.role,
      }

      const res = await axios.post(`${API_URL}/auth/register`, payload)

      set({ user: res.data, isLoading: false })
      return res.data
    } catch (err) {
      set({
        error: err.response?.data?.message || "Registration failed",
        isLoading: false,
      })
      throw err
    }
  },
}))
