/* Gives the page the same storage, photo and Claude functions it has on claude.ai, backed by server.js. */
{
if(new URLSearchParams(location.search).has('k'))history.replaceState(null,'','/'+location.hash);
let docs={},ready=false;const subs=new Set();
const api=async(method,url,body,type='application/json')=>{const r=await fetch(url,{method,body,keepalive:typeof body==='string'&&body.length<60000,headers:body?{'content-type':type}:{}});if(!r.ok)throw{code:'upstream_error'};return r.json()};
const snap=p=>({id:p.split('/').pop(),exists:p in docs,data:()=>docs[p]});
const on=(get,f)=>{const g=()=>f(get());subs.add(g);if(ready)g();return()=>subs.delete(g)};
const es=new EventSource('/api/events');es.onmessage=e=>{docs=JSON.parse(e.data);ready=true;subs.forEach(g=>g())};
const db={doc:p=>({set:v=>api('PUT','/api/doc/'+p,JSON.stringify(v)),delete:()=>api('DELETE','/api/doc/'+p),onSnapshot:f=>on(()=>snap(p),f)}),
 collection:c=>({onSnapshot:f=>on(()=>({docs:Object.keys(docs).filter(k=>k.startsWith(c+'/')).map(snap)}),f)})};
const assets={upload:b=>api('POST','/api/photo',b,'image/jpeg'),delete:id=>api('DELETE','/api/photo/'+id)};
const b64=b=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result.split(',')[1]);r.onerror=no;r.readAsDataURL(b)});
const sample=async()=>{throw{code:'invalid_request'}};
sample.limits=async()=>({images:{maxCount:20}});
sample.json=async(prompt,o)=>{const images=await Promise.all(o.images.map(b64));let r;const stop=()=>api('DELETE','/api/ask').catch(()=>{});o.signal?.addEventListener('abort',stop);
 try{r=await fetch('/api/ask',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({prompt,images,...o.job}),signal:o.signal});r=await r.json()}catch(e){throw{code:e.name==='AbortError'?'cancelled':'upstream_error'}}
 if(r.error)throw{code:r.error};return r.value};
sample.running=()=>api('GET','/api/ask').then(r=>r.job);
sample.done=()=>api('DELETE','/api/ask').catch(()=>{});
const downloads={save:async({filename,data})=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data]));a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}};
window.claude={use:async n=>({db,assets,sample,downloads})[n]||null};
}
