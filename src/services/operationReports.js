import { filterMockRows } from './mockData'
import axios from 'axios'

const deliveryClient=axios.create({baseURL:import.meta.env.VITE_DELIVERY_REPORTS_API_URL||'mock://delivery-reports'})
const packagingClient=axios.create({baseURL:import.meta.env.VITE_PACKAGING_REPORTS_API_URL||'mock://packaging-reports'})
const quantityClient=axios.create({baseURL:import.meta.env.VITE_QUANTITY_REPORTS_API_URL||'mock://quantity-reports'})
for(const client of [deliveryClient,packagingClient,quantityClient])client.interceptors.request.use(config=>{const token=localStorage.getItem('access_token');if(token)config.headers.Authorization=`Bearer ${token}`;return config})
const deliveryKey='healthy-park-delivery-reports-empty-v3',packagingKey='healthy-park-packaging-reports-empty-v3',quantityKey='healthy-park-quantity-reports-empty-v3'
function attachMock(client,path,key){if(!client.defaults.baseURL.startsWith('mock://'))return;client.defaults.adapter=async config=>{await new Promise(resolve=>setTimeout(resolve,250));const rows=JSON.parse(localStorage.getItem(key)||'[]');if(config.method!=='get'||config.url!==path)throw new Error('مسار التقرير غير معروف');return {data:filterMockRows(rows,config.params),status:200,statusText:'OK',headers:{},config}}}
attachMock(deliveryClient,'/delivery-reports',deliveryKey)
attachMock(packagingClient,'/packaging-reports',packagingKey)
attachMock(quantityClient,'/quantity-reports',quantityKey)
export const listDeliveryReport=async (params={})=>(await deliveryClient.get('/delivery-reports',{params})).data
export const listPackagingReport=async (params={})=>(await packagingClient.get('/packaging-reports',{params})).data
export const listQuantityReport=async (params={})=>(await quantityClient.get('/quantity-reports',{params})).data
