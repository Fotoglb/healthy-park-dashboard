import { filterMockRows } from './mockData'
import axios from 'axios'

const baseURL = import.meta.env.VITE_COMPLAINTS_API_URL || 'mock://complaints'
const client = axios.create({ baseURL })
client.interceptors.request.use(config => {
  const token = localStorage.getItem('access_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})
const records = []
if (baseURL.startsWith('mock://')) client.defaults.adapter = async config => {
  await new Promise(resolve => setTimeout(resolve, 300))
  const id = config.url.split('/')[2]
  const data = id ? records.find(row => row.id === id) : filterMockRows(records, config.params)
  if (!data || config.method !== 'get' || !config.url.startsWith('/complaints')) throw new Error('تعذر العثور على الشكوى')
  return { data, status: 200, statusText: 'OK', headers: {}, config }
}
export const listComplaints = async (params={})=>(await client.get('/complaints',{params})).data
export const getComplaint = async id => (await client.get(`/complaints/${encodeURIComponent(id)}`)).data
