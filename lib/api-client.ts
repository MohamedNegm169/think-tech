import axios from "axios"

const API_BASE = "https://rickandmortyapi.com/api"

// Create axios instance with base configuration
export const apiClient = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
})

// Add request/response interceptors for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error)
    throw new Error(error.response?.data?.error || error.message || "Network error")
  },
)
