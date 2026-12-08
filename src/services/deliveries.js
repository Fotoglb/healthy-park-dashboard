import { filterMockRows } from './mockData'
import axios from 'axios'
import { readMockCouriers } from './couriers'
export { listCouriers } from './couriers'

const client=axios.create({baseURL:import.meta.env.VITE_DELIVERIES_API_URL || 'mock://deliveries'})
client.interceptors.request.use(config=>{const token=localStorage.getItem('access_token');if(token)config.headers.Authorization=`Bearer ${token}`;return config})
export const deliveryWindows=['7-9 صباحًا','12-2 ظهرًا','5-7 مساءً']
export function deliveryDate(offset=0){const date=new Date(new Intl.DateTimeFormat('en-CA',{timeZone:'America/Los_Angeles',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())+'T12:00:00Z');date.setUTCDate(date.getUTCDate()+offset);return date.toISOString().slice(0,10)}
const key='healthy-park-deliveries-v1-empty-v2'
function mockDeliveryRows(){
  const customers=['محمد العتيبي','سارة القحطاني','خالد الشمري','نورا الدوسري','فهد الغامدي']
  const regions=['حي النرجس','حي الياسمين','حي العليا','حي الروضة','حي الملقا']
  const couriers=readMockCouriers()
  return Array.from({length:24},(_,i)=>({id:`DEL-${i+1}`,date:deliveryDate(0),customer:customers[i%5],region:regions[i%5],window:deliveryWindows[i%3],courierId:i%4===2?null:couriers[i%5].id,status:i%5===2?'تم التوصيل':i%6===3?'لم يتم الاستلام من العميل':'مؤكد',latitude:24.69+(i%6)*.015,longitude:46.61+Math.floor(i/6)*.025}))
}
if(client.defaults.baseURL.startsWith('mock://'))client.defaults.adapter=async config=>{
  await new Promise(resolve=>setTimeout(resolve,300))
  const rows=JSON.parse(localStorage.getItem(key)||'null')||mockDeliveryRows()
  let data
  if(config.method==='get'&&config.url==='/couriers')data=filterMockRows(readMockCouriers(),config.params)
  else if(config.method==='get'&&config.url==='/deliveries')data=filterMockRows(rows,config.params)
  else if(config.method==='get'&&config.url.startsWith('/deliveries/'))data=rows.find(row=>row.id===decodeURIComponent(config.url.slice(12)))
  else if(config.method==='post'&&config.url==='/delivery-assignments'){
    const input=typeof config.data==='string'?JSON.parse(config.data):config.data
    const selected=rows.filter(row=>input.deliveryIds?.includes(row.id))
    selected.forEach(row=>{row.courierId=input.courierId});data=selected
  }
  if(!data)throw new Error('الطلب غير موجود')
  localStorage.setItem(key,JSON.stringify(rows))
  return {data,status:200,statusText:'OK',headers:{},config}
}
export const listDeliveries=async (date,params={})=>(await client.get('/deliveries',{params:{date,...params}})).data
export const getDelivery=async id=>(await client.get(`/deliveries/${encodeURIComponent(id)}`)).data
export const assignDeliveries=async (deliveryIds,courierId)=>(await client.post('/delivery-assignments',{deliveryIds,courierId})).data
