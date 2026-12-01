const base=(import.meta.env.VITE_API_URL||'').trim().replace(/\/$/,'');
export async function api(path, options={}){
  const response=await fetch(`${base}/api${path}`,{...options,headers:{'Content-Type':'application/json',...(options.headers||{})}});
  let data;try{data=await response.json();}catch{data={error:'Unexpected response from the server.'};}
  if(!response.ok){const error=new Error(data.error||`Request failed (${response.status})`);error.status=response.status;error.retryAfter=Number(response.headers.get('retry-after')||0);throw error;}
  return data;
}
export function visitorId(){const key='nc_signature_visitor_id';try{let id=localStorage.getItem(key);if(!id){id=(globalThis.crypto?.randomUUID?.()||`visitor-${Date.now()}-${Math.random().toString(36).slice(2)}`).replace(/[^\w-]/g,'');localStorage.setItem(key,id);}return id;}catch{return `visitor-${Date.now()}-${Math.random().toString(36).slice(2)}`;}}
let lastViewAt=0;
export function track(type,path=window.location.pathname){try{if(type==='view'){const now=Date.now();if(now-lastViewAt<2500)return;lastViewAt=now;}api('/events',{method:'POST',body:JSON.stringify({type,visitorId:visitorId(),path:String(path).slice(0,150)})}).catch(()=>{});}catch{}}
