import axios from "axios"

const API_URL = process.env.NEXT_PUBLIC_API_URL

export const register = async (userData) => {
  const res = await axios.post(`${API_URL}/auth/register/`, userData)
  return res.data
}

export const login = async (credentials) => {
  const res = await axios.post(`${API_URL}/auth/login/`, credentials)
  return res.data
}
