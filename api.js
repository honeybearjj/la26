(()=>{
const read=k=>{try{return localStorage.getItem(k)}catch{return null}};
const app=document.currentScript.dataset.app, user=read('la26-user');
if(!read('la26-token')){location.replace('index.html');return}
window.USER=user;try{window.MEMBERS=JSON.parse(read('trip-members'))||[user]}catch{window.MEMBERS=[user]}
async function api(q){
  const r=await fetch(window.API_URL,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({...q,key:read('trip-key'),token:read('la26-token')})});
  const j=await r.json();
  if(j.error==='signin'){localStorage.removeItem('la26-token');location.replace('index.html')}
  if(j.error)throw new Error(j.error);
  return j;
}
const mix=s=>{let h=0xa1d620a1;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return h.toString(36)};
const subs=[],urls={},pending={};let docs=[];
window.photoURL=id=>urls[id]||'';
const bytes=b64=>Uint8Array.from(atob(b64),c=>c.charCodeAt(0));
function emit(){
  for(const s of subs){
    const mine=docs.filter(d=>d.col===app+'_'+s.col&&(s.col!=='photos'||urls[d.data.asset]));
    const snap=d=>({id:d.id,exists:true,data:()=>d.data});
    const value=s.id?mine.filter(d=>d.id===s.id).map(snap)[0]||{exists:false}:{docs:mine.map(snap)};
    const sig=mix(JSON.stringify(s.id?mine.filter(d=>d.id===s.id):mine));
    if(sig!==s.sig){s.sig=sig;s.fn(value)}
  }
}
async function photos(){
  const want=docs.filter(d=>d.col===app+'_photos'&&!urls[d.data.asset]&&!pending[d.data.asset]).map(d=>d.data.asset);
  want.forEach(id=>pending[id]=1);
  await Promise.all([0,1,2].map(async()=>{let id;while(id=want.shift()){
    try{urls[id]=URL.createObjectURL(new Blob([bytes((await api({op:'photo',id})).b64)],{type:'image/jpeg'}));emit()}catch{}
    delete pending[id]}}));
}
let busy=null;
const load=()=>busy||(busy=api({op:'list'}).then(j=>{docs=j.docs;emit();photos()}).finally(()=>busy=null));
const fresh=async()=>{if(busy)await busy.catch(()=>{});await load()};
const sub=(col,id,fn,fail)=>{subs.push({col,id,fn});load().catch(fail||(()=>{}))};
const ref=(col,id)=>{const c=app+'_'+col;return{
    set:async data=>{await api({op:'set',col:c,id,data});await fresh()},
    delete:async()=>{await api({op:'del',col:c,id});await fresh()},
    onSnapshot:(fn,fail)=>sub(col,id,fn,fail)}};
const db={
  collection:col=>({onSnapshot:(fn,fail)=>sub(col,null,fn,fail),doc:id=>ref(col,id)}),
  doc:path=>ref(...path.split('/'))
};
const assets={upload:async blob=>{
  const b64=await new Promise(res=>{const f=new FileReader();f.onload=()=>res(f.result.split(',')[1]);f.readAsDataURL(blob)});
  const{id}=await api({op:'upload',b64});urls[id]=URL.createObjectURL(blob);return{id};
}};
window.tripPlan=()=>api({op:'plan'});
window.followLink=reset=>api({op:reset?'followreset':'followlink'});
document.documentElement.classList.toggle('kid',user!=='END');
window.claude={use:async n=>n==='db'?db:n==='assets'?assets:null};
setInterval(()=>{if(!document.hidden)load().catch(()=>{})},30000);
document.addEventListener('DOMContentLoaded',()=>{
  const bar=document.createElement('p');bar.style.cssText='display:flex;justify-content:flex-end;align-items:center;flex-wrap:wrap;gap:8px;font:14px sans-serif;margin:8px';
  bar.innerHTML='<span></span>'+[['menu','Menu'],['out','Sign out']].map(([h,t])=>'<a href="index.html#'+h+'" style="display:inline-flex;align-items:center;min-height:44px;padding:0 14px;border:1.5px solid currentColor;border-radius:8px;color:inherit;text-decoration:none">'+t+'</a>').join('');
  bar.querySelector('span').textContent='Signed in: '+user;document.body.prepend(bar);
});
})();
