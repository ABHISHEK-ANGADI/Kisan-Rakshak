import axios from 'axios'

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 30000, // Increased timeout
  headers: {
    'Content-Type': 'application/json'
  }
})

// Add token to every request
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('farmerToken')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    console.log('🚀 API Request:', config.method.toUpperCase(), config.url)
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Handle responses
API.interceptors.response.use(
  (response) => {
    console.log('✅ API Response:', response.status, response.config.url)
    return response
  },
  (error) => {
    console.error('❌ API Error:', error.response?.status, error.config?.url, error.response?.data)
    if (error.response?.status === 401) {
      localStorage.removeItem('farmerToken')
      localStorage.removeItem('farmer')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// Auth APIs
export const farmerLogin = (data) => API.post('/auth/login-farmer', data)
export const farmerRegister = (data) => API.post('/auth/register-farmer', data)

// Report APIs
export const submitReport = (formData) => {
  console.log('📤 Submitting report with FormData')
  return API.post('/farmer/report', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}

export const getMyReports = () => API.get('/farmer/my-reports')
export const getReportById = (id) => API.get(`/farmer/report/${id}`)
export const getFarmerProfile = () => API.get('/farmer/profile')

export default API