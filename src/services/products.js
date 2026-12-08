import { filterMockRows } from './mockData'
import axios from 'axios'

export const categories = ['طبق رئيسي', 'ساندوتش', 'سناك']
const baseURL = import.meta.env.VITE_PRODUCTS_API_URL || 'mock://products'
const client = axios.create({ baseURL })
client.interceptors.request.use(config => {
  const token = localStorage.getItem('access_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})
const storageKey = 'healthy-park-products-v1-empty-v2'
if (baseURL.startsWith('mock://')) client.defaults.adapter = async config => {
  await new Promise(resolve => setTimeout(resolve,300))
  const records = JSON.parse(localStorage.getItem(storageKey) || 'null') || []
  let data
  if (config.method === 'get' && config.url === '/products') data=filterMockRows(records,config.params)
  else if (config.method === 'get' && config.url.startsWith('/products/')) data = records.find(row => row.id === decodeURIComponent(config.url.slice(10)))
  else if (config.method === 'post' && config.url === '/products') {
    const input = typeof config.data === 'string' ? JSON.parse(config.data) : config.data
    data = {...input, id:crypto.randomUUID()}
    records.unshift(data)
  }
  if (!data) throw new Error('المنتج غير موجود')
  localStorage.setItem(storageKey,JSON.stringify(records))
  return {data,status:config.method === 'post' ? 201 : 200,statusText:'OK',headers:{},config}
}
export const listProducts = async (params={})=>(await client.get('/products',{params})).data
export const getProduct = async id => (await client.get(`/products/${encodeURIComponent(id)}`)).data
export const createProduct = async product => (await client.post('/products',product)).data
