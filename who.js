// Who went where, and on which day. Shared by both maps.
(()=>{
const T=window.Trip={rows:[],upto:null,pickers:[]};
const today=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
const day=s=>s?new Date(s+'T12:00').toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'}):'';
const at=(loc,upto=T.upto)=>T.rows.filter(r=>r.loc===loc&&(!upto||r.date<=upto)).sort((a,b)=>a.date.localeCompare(b.date)||a.t-b.t);
T.at=at;
T.set=docs=>{
  T.rows=docs.map(d=>d.data()).filter(r=>r.loc&&r.who&&/^\d{4}-\d\d-\d\d$/.test(r.date));
  const v={};for(const r of T.rows){const t=Date.parse(r.date+'T00:00')+(r.t%864e5);if(!v[r.loc]||t<v[r.loc].t)v[r.loc]={v:true,t}}
  T.pickers.forEach(f=>f());return v;
};
// "Tue, Dec 29: AA BB / Wed, Dec 30: CC"
T.label=(loc,upto)=>{const by={};for(const r of at(loc,upto))(by[r.date]=by[r.date]||[]).push(r.who);return Object.entries(by).map(([d,w])=>day(d)+': '+w.join(' ')).join(' / ')};
T.picker=(loc,db,members)=>{
  const box=document.createElement('div');box.className='who';
  const lab=document.createElement('label');lab.textContent='Day ';const date=document.createElement('input');date.type='date';date.value=today();lab.appendChild(date);box.appendChild(lab);
  const row=document.createElement('div');row.style.cssText='display:flex;flex-wrap:wrap;gap:8px;margin:8px 0';box.appendChild(row);
  const note=document.createElement('p');note.style.cssText='margin:4px 0;font-size:14px';box.appendChild(note);
  let armed='',timer;
  const btns=members().map(m=>{const b=document.createElement('button');b.type='button';b.textContent=m;b.dataset.m=m;row.appendChild(b);
    b.onclick=async()=>{if(!db())return;const ref=db().doc('visits/'+loc+'__'+m),has=T.rows.some(r=>r.loc===loc&&r.who===m);
      if(has&&armed!==m){armed=m;clearTimeout(timer);timer=setTimeout(()=>{armed='';paint()},4000);paint();return}
      armed='';try{if(has)await ref.delete();else await ref.set({loc,who:m,date:date.value||today(),t:Date.now()})}catch{note.textContent='Not saved. Check the connection and try again.'}};
    return b});
  const paint=()=>{btns.forEach(b=>{const m=b.dataset.m,on=T.rows.some(r=>r.loc===loc&&r.who===m),del=on&&armed===m;b.setAttribute('aria-pressed',on);
      b.textContent=del?'\u2715 REMOVE '+m+'?':on?'\u2713 '+m:m;
      b.style.cssText='font:inherit;min-width:64px;padding:8px 12px;border-radius:20px;border:2px solid '+(del?'#b00020;background:#b00020;color:#fff;font-weight:700':'#121214;background:'+(on?'#121214;color:#fff':'#fff;color:#121214'))});
    note.textContent=armed?'Tap the red button again to remove '+armed+'\u2019s visit.':(T.label(loc,null)||'Tap the initials of everyone who went.')+(T.rows.some(r=>r.loc===loc)?'  (Tap \u2713 initials twice to remove.)':'');
    note.style.color=armed?'#b00020':''};
  T.pickers.push(paint);paint();return box;
};
// Initials under a circle on the map
T.mark=(g,x,y,loc)=>{const w=[...new Set(at(loc).map(r=>r.who))];if(!w.length)return;const s=w.join(' ');g.save();g.font='28px Marker,cursive';g.textAlign='center';g.textBaseline='middle';
  const tw=g.measureText(s).width+16;g.fillStyle='#121214';g.fillRect(x-tw/2,y-17,tw,34);g.fillStyle='#fff';g.fillText(s,x,y+1);g.restore()};
T.banner=(g,W,text)=>{if(!text)return;g.save();g.fillStyle='#fff';g.strokeStyle='#121214';g.lineWidth=4;g.fillRect(W-1180,30,1150,100);g.strokeRect(W-1180,30,1150,100);
  g.fillStyle='#121214';g.font='38px Marker,cursive';g.textAlign='center';g.textBaseline='middle';g.fillText(text,W-605,82,1120);g.restore()};
// One frame per day and place, in date order
T.frames=async(known,pics,load,src,name)=>{
  const seen=new Map();for(const r of [...T.rows].sort((a,b)=>a.date.localeCompare(b.date)||a.t-b.t))if(known(r.loc))seen.set(r.date+'|'+r.loc,r);
  const ev=[...seen.values()],out=[{done:new Set(),upto:'0000',ms:900}],done=new Set(),used=new Set();
  for(const e of ev){done.add(e.loc);
    const w=T.rows.filter(r=>r.loc===e.loc&&r.date===e.date).map(r=>r.who).join(' '),banner=day(e.date)+' · '+name(e.loc)+' · '+w;
    const base={done:new Set(done),hi:e.loc,upto:e.date,banner};
    const later=ev.filter(x=>x.loc===e.loc&&x.date>e.date).length;
    const ps=pics(e.loc).filter(p=>{const d=new Date(p.t);const pd=new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);return !used.has(p)&&(pd<=e.date||!later)});
    if(!ps.length)out.push({...base,ms:1300});
    for(const p of ps){used.add(p);const img=await load(src(p));out.push({...base,photo:img&&{img,cap:name(e.loc)},ms:1600})}}
  out[out.length-1].ms=3500;return out;
};
})();
