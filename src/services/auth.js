import axios from 'axios'

const baseURL = import.meta.env.VITE_AUTH_API_URL || 'mock://auth'
const client = axios.create({ baseURL })

if (baseURL.startsWith('mock://')) {
  client.defaults.adapter = async config => {
    if (config.method !== 'post' || config.url !== '/login') throw new Error('مسار API غير معروف')
    return { data: { accessToken: 'mock-token' }, status: 200, statusText: 'OK', headers: {}, config }
  }
}

export async function login(credentials) {
  const { data } = await client.post('/login', credentials)
  if (data.accessToken) localStorage.setItem('access_token', data.accessToken)
  return data
}
