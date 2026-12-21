import {defaults} from './cms-data'
export const origin=process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://khvriihxseshnqlrfnte.supabase.co'
export const key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_CK2D1nI-6JQHRaR9jfTIFg_dC43BDLV'
export const ready=!!(origin&&key)
export async function request(path,{token,body,upload,method,signal}={}){
 if(!ready)throw Error('Supabase is not connected.')
 const res=await fetch(origin+path,{cache:'no-store',method:method||(body||upload?'POST':'GET'),signal,
 headers:{apikey:key,...(token?{Authorization:'Bearer '+token}:{}),'Content-Type':upload?.type||'application/json'},
 body:upload|| (body?JSON.stringify(body):undefined)})
 const data=await res.json().catch(()=>null)
 if(!res.ok)throw Error(data?.message||data?.msg||data?.error_description||'Request failed. Please sign in again.')
 return data
}
export async function readSite(){
 const [row]=await request('/rest/v1/portfolio?id=eq.1&select=content,revision,updated_at',{signal:AbortSignal.timeout(5000)})
 if(!row)throw Error('The portfolio has not been initialized.')
 return {...row,content:{...defaults,...row.content}}
}
