const json=(d,s=200)=>Response.json(d,{status:s,headers:{'Cache-Control':'no-store'}});
const TYPES=['image/jpeg','image/png','image/webp','video/mp4','video/quicktime','video/webm'];
const hash=async t=>new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)));
async function allowed(request,env){const p=env.ADMIN_PASSWORD||'';if(p.length<12)return false;
const a=await hash(request.headers.get('x-password')||''),b=await hash(encodeURIComponent(p));return a.reduce((d,v,i)=>d|(v^b[i]),0)===0}
export async function onRequestGet({env}){const l=await env.MEDIA.list({limit:100,include:['customMetadata','httpMetadata']});
return json(l.objects.map(o=>({id:o.key,caption:o.customMetadata?.caption||'',type:o.httpMetadata?.contentType||''})))}
export async function onRequestPost({request,env}){if(!await allowed(request,env))return json({error:'Wrong password'},401);
const type=request.headers.get('content-type'),size=+request.headers.get('content-length');
if(!TYPES.includes(type))return json({error:'Only photos and videos are allowed'},415);
if(!size||size>95e6)return json({error:'File must be under 95 MB'},413);
let caption='';try{caption=decodeURIComponent(request.headers.get('x-caption')||'').slice(0,200)}catch{}
const id=String(1e13-Date.now())+'-'+crypto.randomUUID().slice(0,8);
await env.MEDIA.put(id,request.body,{httpMetadata:{contentType:type},customMetadata:{caption}});return json({id})}
export async function onRequestDelete({request,env}){if(!await allowed(request,env))return json({error:'Wrong password'},401);
const id=new URL(request.url).searchParams.get('id');if(!id)return json({error:'Missing id'},400);await env.MEDIA.delete(id);return json({ok:true})}
