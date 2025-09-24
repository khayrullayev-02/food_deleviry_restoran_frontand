import axios from "axios"

const API_URL = "http://127.0.0.1:8000/api/auth"

export const authAPI = {
  register: async (userData) => {
    const res = await axios.post(`${API_URL}/register/`, userData)
    return res.data
  },

  login: async (credentials) => {
    const res = await axios.post(`${API_URL}/login/`, credentials)
    return res.data
  },

  logout: async () => {
    const res = await axios.post(`${API_URL}/logout/`)
    return res.data
  },

  getProfile: async () => {
    const token = localStorage.getItem("access_token")
    const res = await axios.get(`${API_URL}/me/`, {
      headers: { Authorization: `Bearer ${token}` },
    })
    return res.data
  },

  updateProfile: async (userData) => {
    const token = localStorage.getItem("access_token")
    const res = await axios.put(`${API_URL}/me/`, userData, {
      headers: { Authorization: `Bearer ${token}` },
    })
    return res.data
  },
}
