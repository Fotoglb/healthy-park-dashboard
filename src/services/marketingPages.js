import { filterMockRows } from './mockData'
import axios from 'axios'

const carts=axios.create({baseURL:import.meta.env.VITE_ABANDONED_CARTS_API_URL||'mock://abandoned-carts'})
const vouchers=axios.create({baseURL:import.meta.env.VITE_COUPONS_API_URL||'mock://coupons'})
for(const api of [carts,vouchers])api.interceptors.request.use(config=>{const token=localStorage.getItem('access_token');if(token)config.headers.Authorization=`Bearer ${token}`;return config})
function mock(api,path,key){if(!api.defaults.baseURL.startsWith('mock://'))return;api.defaults.adapter=async config=>{await new Promise(resolve=>setTimeout(resolve,250));const rows=JSON.parse(localStorage.getItem(key)||'null')||[];let data;if(config.method==='get'&&config.url===path)data=filterMockRows(rows,config.params);else if(config.method==='get'&&config.url.startsWith(path+'/'))data=rows.find(row=>row.id===decodeURIComponent(config.url.slice(path.length+1)));if(!data)throw new Error('السجل غير موجود');localStorage.setItem(key,JSON.stringify(rows));return{data,status:200,statusText:'OK',headers:{},config}}}
mock(carts,'/abandoned-carts','healthy-park-abandoned-carts-v1-empty-v2')
mock(vouchers,'/coupons','healthy-park-coupons-v1-empty-v2')
export const listCarts=async(params={})=>(await carts.get('/abandoned-carts',{params})).data
export const getCart=async id=>(await carts.get(`/abandoned-carts/${encodeURIComponent(id)}`)).data
export const listCoupons=async(params={})=>(await vouchers.get('/coupons',{params})).data
export const getCoupon=async id=>(await vouchers.get(`/coupons/${encodeURIComponent(id)}`)).data
export async function createCoupon(input){
  if(!vouchers.defaults.baseURL.startsWith('mock://'))return (await vouchers.post('/coupons',input)).data
  const rows=JSON.parse(localStorage.getItem('healthy-park-coupons-v1-empty-v2')||'null')||[]
  const item={...input,id:crypto.randomUUID()};rows.unshift(item);localStorage.setItem('healthy-park-coupons-v1-empty-v2',JSON.stringify(rows));return item
}
