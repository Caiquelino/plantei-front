import axios from 'axios'

console.log('MODE:', import.meta.env.MODE)
console.log('API:', import.meta.env.VITE_API_BASE_URL)

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})
