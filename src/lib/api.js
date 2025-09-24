import axios from "axios"

const API_URL = process.env.NEXT_PUBLIC_API_URL

// Ro‘yxatdan o‘tish
export const registerUser = async (userData) => {
  const res = await axios.post(`${API_URL}/register/`, userData)
  return res.data
}

// Login
export const loginUser = async (credentials) => {
  const res = await axios.post(`${API_URL}/login/`, credentials)
  return res.data
}

// Profil olish
export const getProfile = async (token) => {
  const res = await axios.get(`${API_URL}/me/`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
  return res.data
}
