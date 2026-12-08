import { filterMockRows } from './mockData'
import axios from 'axios'

const baseURL = import.meta.env.VITE_SUBSCRIPTIONS_API_URL || 'mock://subscriptions'
const key = 'healthy-park-subscriptions-v1-empty-v2'
export const options = {
  city: ['الرياض', 'جدة', 'الدمام', 'مكة', 'الخبر'],
  service: ['توصيل', 'استلام'],
  coupon: ['Healthy10', '-', 'Welcome20', 'Ramadan'],
  status: ['نشط', 'مجمد', 'منتهي'],
}
const client = axios.create({ baseURL })
client.interceptors.request.use(config => {
  const token = localStorage.getItem('access_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})
if (baseURL.startsWith('mock://')) {
  client.defaults.adapter = async config => {
    await new Promise(resolve => setTimeout(resolve, 350))
    let rows = JSON.parse(localStorage.getItem(key) || 'null')
    if (!rows) rows = []
    let data
    if (config.method === 'get' && config.url === '/subscriptions') data=filterMockRows(rows,config.params)
    else if (config.method === 'post' && config.url === '/subscriptions') {
      const input = typeof config.data === 'string' ? JSON.parse(config.data) : config.data
      data = { ...input, customer: input.customer.trim(), id: crypto.randomUUID(), left: 0, frozen: 0 }
      rows.unshift(data)
    } else throw new Error('مسار API غير معروف')
    localStorage.setItem(key, JSON.stringify(rows))
    return { data, status: config.method === 'post' ? 201 : 200, statusText: 'OK', headers: {}, config }
  }
}
export const listSubscriptions = async (params={})=>(await client.get('/subscriptions',{params})).data
export const createSubscription = async payload => (await client.post('/subscriptions', payload)).data
