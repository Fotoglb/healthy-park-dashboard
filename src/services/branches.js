import { filterMockRows } from './mockData'
import axios from 'axios'

export const branchCities=['مكة','جدة','الرياض','الخبر','الدمام']
export const branchTypes=['توصيل','استلام']
const client=axios.create({baseURL:import.meta.env.VITE_BRANCHES_API_URL||'mock://branches'})
client.interceptors.request.use(config=>{const token=localStorage.getItem('access_token');if(token)config.headers.Authorization=`Bearer ${token}`;return config})
const key='healthy-park-branches-v1-empty-v2'
const normalize=value=>value.trim().replace(/\s+/g,' ')
if(client.defaults.baseURL.startsWith('mock://'))client.defaults.adapter=async config=>{
  await new Promise(resolve=>setTimeout(resolve,300))
  const rows=JSON.parse(localStorage.getItem(key)||'null')||[];let data
  if(config.method==='get'&&config.url==='/branches')data=filterMockRows(rows,config.params)
  else if(config.method==='get'&&config.url.startsWith('/branches/'))data=rows.find(row=>row.id===decodeURIComponent(config.url.slice('/branches/'.length)))
  else if(config.method==='post'&&config.url==='/branches'){
    const input=typeof config.data==='string'?JSON.parse(config.data):config.data
    data={id:crypto.randomUUID(),city:input.city,name:normalize(input.name),type:input.type,serviceHours:normalize(input.serviceHours),active:input.active};rows.unshift(data)
  }
  if(!data)throw new Error('الفرع غير موجود')
  localStorage.setItem(key,JSON.stringify(rows))
  return {data,status:config.method==='post'?201:200,statusText:'OK',headers:{},config}
}
export const listBranches=async (params={})=>(await client.get('/branches',{params})).data
export const getBranch=async id=>(await client.get(`/branches/${encodeURIComponent(id)}`)).data
export const createBranch=async input=>(await client.post('/branches',input)).data
