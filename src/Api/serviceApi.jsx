import axios from "axios"

const API = axios.create({
  baseURL: "http://localhost:5000/api", // backend URL
  headers: {
    "Content-Type": "application/json"
  }
})

/*
  Automatically attach JWT token to every request
*/
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token")

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  (error) => Promise.reject(error)
)

/*
  Global response error handling
*/
API.interceptors.response.use(
  (response) => response,
  (error) => {
    // If token expired or invalid → logout
    if (error.response?.status === 401) {
      localStorage.clear()
      window.location.href = "/login"
    }

    return Promise.reject(error)
  }
)

export default API