import { filterMockRows } from './mockData'
import axios from 'axios'

export const customerCities=['الرياض','جدة','الدمام','مكة','الخبر']
const key='healthy-park-customers-v1-empty-v2'
const api=axios.create({baseURL:import.meta.env.VITE_CUSTOMERS_API_URL||'mock://customers'})
api.interceptors.request.use(config=>{const token=localStorage.getItem('access_token');if(token)config.headers.Authorization=`Bearer ${token}`;return config})
if(api.defaults.baseURL.startsWith('mock://'))api.defaults.adapter=async config=>{await new Promise(resolve=>setTimeout(resolve,250));const rows=JSON.parse(localStorage.getItem(key)||'null')||[];let data;if(config.method==='get'&&config.url==='/customers')data=filterMockRows(rows,config.params);else if(config.method==='get'&&config.url.startsWith('/customers/'))data=rows.find(r=>r.id===decodeURIComponent(config.url.slice(10)));else if(config.method==='post'&&config.url==='/customers'){const input=typeof config.data==='string'?JSON.parse(config.data):config.data;data={...input,id:crypto.randomUUID(),subscriptions:0,joinedAt:new Date().toISOString().slice(0,10)};rows.unshift(data)}if(!data)throw new Error('العميل غير موجود');localStorage.setItem(key,JSON.stringify(rows));return{data,status:config.method==='post'?201:200,statusText:'OK',headers:{},config}}
export const listCustomers=async(params={})=>(await api.get('/customers',{params})).data
export const getCustomer=async id=>(await api.get(`/customers/${encodeURIComponent(id)}`)).data
export const createCustomer=async input=>(await api.post('/customers',input)).data
