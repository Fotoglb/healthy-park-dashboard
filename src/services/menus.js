import { filterMockRows } from './mockData'
import axios from 'axios'

export const weekdays = ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة']
const baseURL = import.meta.env.VITE_MENUS_API_URL || 'mock://menus'
const client = axios.create({baseURL})
client.interceptors.request.use(config => {
  const token = localStorage.getItem('access_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})
const storageKey = 'healthy-park-menus-v1-empty-v2'
if (baseURL.startsWith('mock://')) client.defaults.adapter = async config => {
  await new Promise(resolve => setTimeout(resolve,300))
  const rows = JSON.parse(localStorage.getItem(storageKey) || 'null') || []
  let data
  if (config.method === 'get' && config.url === '/menus') data=filterMockRows(rows,config.params)
  else if (config.method === 'get' && config.url.startsWith('/menus/')) data = rows.find(row => row.id === decodeURIComponent(config.url.slice(7)))
  else if (config.method === 'post' && config.url === '/menus') {
    const input = typeof config.data === 'string' ? JSON.parse(config.data) : config.data
    data = {...input,id:crypto.randomUUID(),status:input.active ? 'منشور' : 'مسودة'}
    rows.unshift(data)
  }
  if (!data) throw new Error('القائمة غير موجودة')
  localStorage.setItem(storageKey,JSON.stringify(rows))
  return {data,status:config.method === 'post' ? 201 : 200,statusText:'OK',headers:{},config}
}
export const listMenus = async (params={})=>(await client.get('/menus',{params})).data
export const getMenu = async id => (await client.get(`/menus/${encodeURIComponent(id)}`)).data
export const createMenu = async menu => (await client.post('/menus',menu)).data
