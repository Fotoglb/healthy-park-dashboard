import { filterMockRows } from './mockData'
import axios from 'axios'
const definitions={campaigns:{url:'/campaigns',env:import.meta.env.VITE_CAMPAIGNS_API_URL},reviews:{url:'/reviews',env:import.meta.env.VITE_REVIEWS_API_URL},companies:{url:'/companies',env:import.meta.env.VITE_COMPANIES_API_URL}}
const campaignKey='healthy-park-campaigns-created-v3'
const companyKey='healthy-park-companies-created-v3'
const clients={}
for(const [kind,def] of Object.entries(definitions)){
 const api=axios.create({baseURL:def.env||`mock://${kind}`});api.interceptors.request.use(config=>{const token=localStorage.getItem('access_token');if(token)config.headers.Authorization=`Bearer ${token}`;return config})
 if(api.defaults.baseURL.startsWith('mock://'))api.defaults.adapter=async config=>{await new Promise(resolve=>setTimeout(resolve,250));const key=kind==='campaigns'?campaignKey:kind==='companies'?companyKey:null;const rows=key?JSON.parse(localStorage.getItem(key)||'[]'):[];let data;if(config.method==='get'&&config.url===def.url)data=filterMockRows(rows,config.params);else if(config.method==='get'&&config.url.startsWith(def.url+'/'))data=rows.find(row=>row.id===decodeURIComponent(config.url.slice(def.url.length+1)));else if(key&&config.method==='post'&&config.url===def.url){const input=typeof config.data==='string'?JSON.parse(config.data):config.data;data={...input,id:crypto.randomUUID()};rows.unshift(data);localStorage.setItem(key,JSON.stringify(rows))}if(!data)throw new Error('السجل غير موجود');return{data,status:config.method==='post'?201:200,statusText:'OK',headers:{},config}}
 clients[kind]=api
}
export const listEntity=async (kind,params={})=>(await clients[kind].get(definitions[kind].url,{params})).data
export const getEntity=async(kind,id)=>(await clients[kind].get(`${definitions[kind].url}/${encodeURIComponent(id)}`)).data
export async function createCampaign(input){
 return (await clients.campaigns.post('/campaigns',input)).data
}
export async function createCompany(input){
 return (await clients.companies.post('/companies',input)).data
}
