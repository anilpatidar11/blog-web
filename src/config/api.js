import axios from 'axios'
import toast from 'react-hot-toast'
const API = import.meta.env.VITE_API_URL;
const api = axios.create({
  baseURL: `${API}/api`,
  timeout: 12000,
  headers: { 'Content-Type': 'application/json' },
})


api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status  = error.response?.status
    const message = error.response?.data?.message

    if (status === 401) {

      localStorage.removeItem('authToken')
      localStorage.removeItem('authUser')
      window.dispatchEvent(new CustomEvent('auth:logout'))
      toast.error('Session expired. Please login again.')
    }

    if (status >= 500) {
      toast.error('Server error. Please try again later.')
    }

    return Promise.reject(error)
  }
)

export default api