(async()=>{const box=document.querySelector('[data-gallery]');if(!box)return;const note=document.querySelector('[data-empty]');
try{const r=await fetch('/api/posts');if(!r.ok)throw 0;const list=(await r.json()).slice(0,+box.dataset.gallery||100);
if(!list.length)return;if(note)note.hidden=true;box.closest('section').hidden=false;
for(const p of list){const f=document.createElement('figure'),video=p.type.startsWith('video'),m=document.createElement(video?'video':'img');
m.src='/media/'+p.id+(video?'#t=0.1':'');if(video){m.controls=true;m.playsInline=true;m.preload='metadata'}else{m.alt=p.caption||'Flawless Touch work';m.loading='lazy'}
const c=document.createElement('figcaption');c.textContent=p.caption;f.append(m,c);box.append(f)}}catch{}})();
