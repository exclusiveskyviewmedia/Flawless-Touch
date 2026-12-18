export async function onRequestGet({request,env,params}){const head=await env.MEDIA.head(params.id);if(!head)return new Response('Not found',{status:404});
const size=head.size,h=new Headers({'Content-Type':head.httpMetadata.contentType,'Accept-Ranges':'bytes','X-Content-Type-Options':'nosniff','Cache-Control':'public, max-age=3600'});
let start=0,end=size-1,status=200;const m=/^bytes=(\d*)-(\d*)$/.exec(request.headers.get('range')||'');
if(m&&(m[1]||m[2])){if(m[1]){start=+m[1];if(m[2])end=Math.min(+m[2],end)}else start=Math.max(size-+m[2],0);
if(start>end)return new Response(null,{status:416,headers:{'Content-Range':`bytes */${size}`}});status=206;h.set('Content-Range',`bytes ${start}-${end}/${size}`)}
h.set('Content-Length',end-start+1);const o=await env.MEDIA.get(params.id,{range:{offset:start,length:end-start+1}});return new Response(o.body,{status,headers:h})}
