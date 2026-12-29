// Friends' view: read only. No sign in, no family key.
(()=>{
const m=/^#f=([\w-]+)$/.exec(location.hash);
if(m){try{localStorage.setItem('la26-follow',m[1])}catch{}window.FKEY=m[1];history.replaceState(0,'',location.pathname)}
const key=()=>{try{return localStorage.getItem('la26-follow')||window.FKEY}catch{return window.FKEY}};
window.FOLLOW=true;window.USER='';window.MEMBERS=[];
document.documentElement.classList.add('follow');
const urls={},subs=[];let data=null,err='';
window.photoURL=id=>urls[id]||'';
async function api(q){const j=await(await fetch(window.API_URL,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({...q,follow:key()})})).json();if(j.error)throw new Error(j.error);return j}
const snap=d=>({id:d.id,exists:true,data:()=>d.data});
function emit(){for(const s of subs){
  if(s.col==='meta'){if(data.meta)s.fn(snap({id:'trip',data:data.meta}));continue}
  const list=(data[s.col]||[]).filter(d=>s.col!=='photos'||urls[d.data.asset]);
  const sig=JSON.stringify(list);if(sig!==s.sig){s.sig=sig;s.fn({docs:list.map(snap)})}}}
let busy=false;
async function load(){if(busy)return;busy=true;
  try{data=await api({op:'follow'});emit();
    for(const p of data.photos){const id=p.data.asset;if(urls[id])continue;
      try{const b=(await api({op:'followphoto',id})).b64;urls[id]=URL.createObjectURL(new Blob([Uint8Array.from(atob(b),c=>c.charCodeAt(0))],{type:'image/jpeg'}));emit()}catch{}}
  }catch(e){const n=document.getElementById('note');if(n)n.textContent=e.message;data={visits:[],photos:[]};emit()}
  finally{busy=false}}
const on=(col,fn)=>{subs.push({col,fn});data?emit():load()};
const db={collection:c=>({onSnapshot:fn=>on(c,fn)}),doc:p=>({onSnapshot:fn=>on(p.split('/')[0],fn)})};
window.claude={use:async n=>n==='db'?db:null};
setInterval(()=>{if(!document.hidden)load()},60000);
})();
