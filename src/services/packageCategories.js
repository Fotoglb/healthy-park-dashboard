import { filterMockRows } from './mockData'
import axios from 'axios'

export const categoryOptions = {
  category: ['وجبة رئيسية', 'سناك'],
  type: ['مجدول', 'رصيد'],
  company: ['-', 'شركة النخبة', 'مجموعة الواحة'],
}
const baseURL = import.meta.env.VITE_PACKAGE_CATEGORIES_API_URL || 'mock://package-categories'
const client = axios.create({ baseURL })
client.interceptors.request.use(config => {
  const token = localStorage.getItem('access_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})
const storageKey = 'healthy-park-package-categories-v1-empty-v2'
if (baseURL.startsWith('mock://')) client.defaults.adapter = async config => {
  await new Promise(resolve => setTimeout(resolve,300))
  const rows = JSON.parse(localStorage.getItem(storageKey) || 'null') || []
  let data
  if (config.method === 'get' && config.url === '/package-categories') data=filterMockRows(rows,config.params)
  else if (config.method === 'get' && config.url.startsWith('/package-categories/')) data = rows.find(row => row.id === decodeURIComponent(config.url.slice('/package-categories/'.length)))
  else if (config.method === 'post' && config.url === '/package-categories') {
    const input = typeof config.data === 'string' ? JSON.parse(config.data) : config.data
    data = {...input,id:crypto.randomUUID(),order:Number(input.order)}
    rows.unshift(data)
  }
  if (!data) throw new Error('التصنيف غير موجود')
  localStorage.setItem(storageKey,JSON.stringify(rows))
  return {data,status:config.method === 'post' ? 201 : 200,statusText:'OK',headers:{},config}
}
export const listPackageCategories = async (params={})=>(await client.get('/package-categories',{params})).data
export const getPackageCategory = async id => (await client.get(`/package-categories/${encodeURIComponent(id)}`)).data
export const createPackageCategory = async input => (await client.post('/package-categories',input)).data
