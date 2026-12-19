import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Turn backend error responses into one readable message.
// Validation errors arrive as "Validation failed" with the real text in `details`,
// so use those messages instead. Pages read error.response.data.error.message.
const toReadableMessage = (message) =>
  Array.isArray(message) ? message.join('. ') : message

api.interceptors.response.use(
  response => response,
  error => {
    const apiError = error.response?.data?.error

    if (apiError) {
      const details = Array.isArray(apiError.details)
        ? apiError.details.map(d => d.message)
        : []
      const message = toReadableMessage(details.length ? details : apiError.message)
      apiError.message = message
      error.message = message
    }

    console.error('API Error:', error.response?.data || error.message)
    return Promise.reject(error)
  }
)

export default api