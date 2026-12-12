import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios'

export interface ApiErrorPayload {
  message?: string
  code?: string
}

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api/v1',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
  // For "HttpOnly cookies" in Golang-backend
  // withCredentials: true,
})

// TEMP: Unnecessary before tokens implementation on backend
// TODO AFTER: Uncomment, make tweaks if need
// apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
//   const token = localStorage.getItem('access_token')
//   if (token && config.headers) {
//     config.headers.Authorization = `Bearer ${token}`
//   }
//   return config
// })

// apiClient.interceptors.response.use(
//   (responce) => responce,
//   (error: AxiosError<ApiErrorPayload>) => {
//     if (error.response?.status === 401) {
//       localStorage.removeItem('access_token')
//       // LATER: Maybe router.push('/login')?
//     }

//     const serverMessage = error.response?.data?.message
//     const fallbackMessage = error.message || 'Server connection error'

//     return Promise.reject(new Error(serverMessage || fallbackMessage))
//   },
// )
