import { filterMockRows } from './mockData'
import axios from 'axios'

const api=axios.create({baseURL:import.meta.env.VITE_ORDERS_API_URL||'mock://orders'})
api.interceptors.request.use(config=>{const token=localStorage.getItem('access_token');if(token)config.headers.Authorization=`Bearer ${token}`;return config})
const key='healthy-park-orders-v1-empty-v2'
const statuses=['مدفوع','قيد المعالجة','منتهي']
if(api.defaults.baseURL.startsWith('mock://'))api.defaults.adapter=async config=>{await new Promise(resolve=>setTimeout(resolve,250));const rows=JSON.parse(localStorage.getItem(key)||'null')||[];let data;if(config.method==='get'&&config.url==='/orders')data=filterMockRows(rows,config.params);else if(config.method==='get'&&config.url.startsWith('/orders/'))data=rows.find(r=>r.id===decodeURIComponent(config.url.slice(8)));if(!data)throw new Error('الطلب غير موجود');localStorage.setItem(key,JSON.stringify(rows));return{data,status:200,statusText:'OK',headers:{},config}}
export const listOrders=async(params={})=>(await api.get('/orders',{params})).data
export const getOrder=async id=>(await api.get(`/orders/${encodeURIComponent(id)}`)).data
export {statuses}
