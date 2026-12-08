import { filterMockRows } from './mockData'
import axios from 'axios'

export const packageOptions = {
  subscriptionType: ['مجدول', 'رصيد'],
  size: ['صغير', 'وسط', 'كبير'],
  gender: ['رجال', 'نساء'],
}
const baseURL = import.meta.env.VITE_MENU_PACKAGES_API_URL || 'mock://menu-packages'
const client = axios.create({baseURL})
client.interceptors.request.use(config => {
  const token = localStorage.getItem('access_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})
const storageKey = 'healthy-park-menu-packages-v1-empty-v2'
if (baseURL.startsWith('mock://')) client.defaults.adapter = async config => {
  await new Promise(resolve => setTimeout(resolve,300))
  const rows = JSON.parse(localStorage.getItem(storageKey) || 'null') || []
  let data
  if (config.method === 'get' && config.url === '/menu-packages') data=filterMockRows(rows,config.params)
  else if (config.method === 'get' && config.url.startsWith('/menu-packages/')) data = rows.find(row => row.id === decodeURIComponent(config.url.slice('/menu-packages/'.length)))
  else if (config.method === 'post' && config.url === '/menu-packages') {
    const input = typeof config.data === 'string' ? JSON.parse(config.data) : config.data
    data = {...input,id:crypto.randomUUID(),dailyMeals:Number(input.dailyMeals)}
    rows.unshift(data)
  }
  if (!data) throw new Error('الباقة غير موجودة')
  localStorage.setItem(storageKey,JSON.stringify(rows))
  return {data,status:config.method === 'post' ? 201 : 200,statusText:'OK',headers:{},config}
}
export const listMenuPackages = async (params={})=>(await client.get('/menu-packages',{params})).data
export const getMenuPackage = async id => (await client.get(`/menu-packages/${encodeURIComponent(id)}`)).data
export const createMenuPackage = async input => (await client.post('/menu-packages',input)).data
