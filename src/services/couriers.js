import { filterMockRows } from './mockData'
import axios from 'axios'

export const courierRoles=['مندوب','مدير','استلام فقط']
const key='healthy-park-couriers-v1-empty-v2'
export function readMockCouriers(){
  const stored=localStorage.getItem(key)
  if(stored)return JSON.parse(stored)
  const names=['أحمد الزهراني','ياسر الحربي','عمر المالكي','بدر السبيعي','ماجد الشهري']
  const usernames=['ahmed.z','yasser.h','omar.m','bader.s','majed.sh']
  const rows=Array.from({length:5},(_,i)=>({id:`DR-${i+1}`,name:names[i],username:usernames[i],phone:`055${String(1000000+i)}`,email:`courier${i+1}@example.com`,role:courierRoles[i%3]}))
  localStorage.setItem(key,JSON.stringify(rows));return rows
}
const client=axios.create({baseURL:import.meta.env.VITE_COURIERS_API_URL||import.meta.env.VITE_DELIVERIES_API_URL||'mock://couriers'})
client.interceptors.request.use(config=>{const token=localStorage.getItem('access_token');if(token)config.headers.Authorization=`Bearer ${token}`;return config})
if(client.defaults.baseURL.startsWith('mock://'))client.defaults.adapter=async config=>{
  await new Promise(resolve=>setTimeout(resolve,300))
  const rows=readMockCouriers();let data
  if(config.method==='get'&&config.url==='/couriers')data=filterMockRows(rows,config.params)
  else if(config.method==='get'&&config.url.startsWith('/couriers/'))data=rows.find(row=>row.id===decodeURIComponent(config.url.slice(10)))
  else if(config.method==='post'&&config.url==='/couriers'){
    const input=typeof config.data==='string'?JSON.parse(config.data):config.data
    data={...input,id:crypto.randomUUID()}
    rows.unshift(data);localStorage.setItem(key,JSON.stringify(rows))
  }
  if(!data)throw new Error('المندوب غير موجود')
  return {data,status:config.method==='post'?201:200,statusText:'OK',headers:{},config}
}
export const listCouriers=async (params={})=>(await client.get('/couriers',{params})).data
export const getCourier=async id=>(await client.get(`/couriers/${encodeURIComponent(id)}`)).data
export const createCourier=async input=>(await client.post('/couriers',input)).data
