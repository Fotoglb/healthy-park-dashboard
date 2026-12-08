import { filterMockRows } from './mockData'
import axios from 'axios'

export const deliveryCities=['الرياض','جدة','الدمام','مكة','الخبر']
const client=axios.create({baseURL:import.meta.env.VITE_DELIVERY_AREAS_API_URL||'mock://delivery-areas'})
client.interceptors.request.use(config=>{const token=localStorage.getItem('access_token');if(token)config.headers.Authorization=`Bearer ${token}`;return config})
const key='healthy-park-delivery-areas-v1-empty-v2'
const normalize=value=>value.trim().replace(/\s+/g,' ')
if(client.defaults.baseURL.startsWith('mock://'))client.defaults.adapter=async config=>{
  await new Promise(resolve=>setTimeout(resolve,300))
  const rows=JSON.parse(localStorage.getItem(key)||'null')||[];let data
  if(config.method==='get'&&config.url==='/delivery-areas')data=filterMockRows(rows,config.params)
  else if(config.method==='get'&&config.url.startsWith('/delivery-areas/'))data=rows.find(row=>row.id===decodeURIComponent(config.url.slice('/delivery-areas/'.length)))
  else if(config.method==='post'&&config.url==='/delivery-areas'){
    const input=typeof config.data==='string'?JSON.parse(config.data):config.data
    data={id:crypto.randomUUID(),city:input.city,region:normalize(input.region)};rows.unshift(data)
  }
  if(!data)throw new Error('المنطقة غير موجودة')
  localStorage.setItem(key,JSON.stringify(rows))
  return {data,status:config.method==='post'?201:200,statusText:'OK',headers:{},config}
}
export const listDeliveryAreas=async (params={})=>(await client.get('/delivery-areas',{params})).data
export const getDeliveryArea=async id=>(await client.get(`/delivery-areas/${encodeURIComponent(id)}`)).data
export const createDeliveryArea=async input=>(await client.post('/delivery-areas',input)).data
