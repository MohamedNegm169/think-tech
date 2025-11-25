import axios from "axios"

const API_BASE = "https://rickandmortyapi.com/api"

export const apiClient = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
})

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error)
    throw new Error(error.response?.data?.error || error.message || "Network error")
  },
)
