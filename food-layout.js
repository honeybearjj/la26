// Asset HB-2026-5C0E92B7A1 | Required Notice: Copyright 2026 Honeybear Jiu Jitsu | Non-commercial use only (CC BY-NC 4.0).
// Phone-first layout for the family food page: rearranges the existing controls; filtering stays in the page.
(()=>{
const mix=s=>{let h=0xa1d620a1;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return h.toString(36)};
const $=i=>document.getElementById(i),el=(t,a={},...k)=>{const e=Object.assign(document.createElement(t),a);e.append(...k);return e};
const bar=document.querySelector('.bar'),pick=document.querySelector('.pick'),tip=document.querySelector('.tip'),q=$('q'),n=$('n'),map=$('map2');
if(!bar||!pick||!map)return;
document.head.appendChild(el('style',{textContent:`
.find{display:flex;gap:8px;margin:12px 0 8px}.find input{flex:1;min-width:0}.find input,.find button,.chips button,.fold select,.tools button{font:inherit;min-height:44px;border:1px solid var(--line);border-radius:10px;background:var(--card);color:var(--ink);padding:8px 12px}
.find button{font-weight:700;background:var(--ink);color:var(--card);border-color:var(--ink)}
.chips{display:grid;grid-template-columns:1fr 1fr;gap:8px}.chips button{font-weight:700}.chips button[aria-pressed="true"]{background:var(--ink);color:var(--card);border-color:var(--ink)}
.fold{border:1px solid var(--line);border-radius:10px;background:var(--card);padding:0 12px;margin:8px 0}.fold>summary{font-weight:700;padding:12px 0;cursor:pointer}
.fold label{display:flex;flex-direction:column;gap:3px;font-size:14px;font-weight:700;margin:0 0 10px}.fold select{width:100%}.fold .pick{display:block;margin:0}
.tools{display:flex;gap:8px;margin:8px 0}.tools button{flex:1;font-weight:700}
.mapbox{overflow:auto;max-height:75vh;border:2px solid var(--ink);border-radius:10px}.mapbox #map2{border:0;border-radius:0}.mapbox.big #map2{width:300%}`})).dataset.k=mix('HB-2026-5C0E92B7A1');

// search box with a button
const results=()=>{q.dispatchEvent(new Event('input'));q.blur();$('list').scrollIntoView({block:'start',behavior:'smooth'})};
const go=el('button',{type:'button',textContent:'Search',onclick:results});
q.placeholder='Name, street or food';q.addEventListener('keydown',e=>{if(e.key==='Enter')results()});
const find=el('div',{className:'find'},q,go);

// one-tap filters drive the existing dropdowns
const set=(id,v)=>{$(id).value=v;$(id).dispatchEvent(new Event(id==='op'?'change':'input'));paint()};
const chips=[['Open now','op','1'],['Dedicated GF','t','d'],['Top picks','t','top'],['Grocery','t','g']].map(([text,id,v])=>{
  const b=el('button',{type:'button',textContent:text,onclick:()=>set(id,$(id).value===v?'':v)});b.dataset.f=id+':'+v;return b});
const paint=()=>chips.forEach(b=>{const[id,v]=b.dataset.f.split(':');b.setAttribute('aria-pressed',$(id).value===v)});

const named=(text,id)=>el('label',{},text,$(id));
const clear=el('button',{type:'button',textContent:'Clear all filters',onclick:()=>{q.value='';['op','r','k','t'].forEach(i=>set(i,''))}});
const more=el('details',{className:'fold'},el('summary',{textContent:'More filters'}),named('Area','r'),named('Type of place','k'),named('Gluten-free level','t'),el('div',{className:'tools'},clear));
$('op').hidden=true;bar.after(find,el('div',{className:'chips'},...chips),more,el('div',{hidden:true},$('op')),n);
['r','k','t'].forEach(i=>$(i).addEventListener('input',paint));bar.remove();paint();

// settings and long explanations fold away; the celiac warning stays visible
const h1=document.querySelector('h1');
const intro=[];for(let e=h1.nextElementSibling;e&&e.tagName==='P';e=e.nextElementSibling)intro.push(e);
const about=el('details',{className:'fold'},el('summary',{textContent:'About these listings'}),...intro,...[...tip.childNodes].filter(c=>c.nodeName!=='B').map(c=>c.cloneNode(true)));
const prefs=el('details',{className:'fold'},el('summary',{textContent:'Starting station and map app'}),pick);
tip.innerHTML='<b>Celiac:</b> call ahead about cross-contact. Listings are not inspections.';
n.after(prefs,about);

// map: zoom button, extras folded
const box=el('div',{className:'mapbox'});map.before(box);box.append(map);
const zoom=el('button',{type:'button',textContent:'Zoom in map',onclick:()=>{const big=box.classList.toggle('big');zoom.textContent=big?'Fit whole map':'Zoom in map'}});
box.after(el('div',{className:'tools'},zoom));
const row=$('slides').parentElement;const extra=el('details',{className:'fold'},el('summary',{textContent:'Photos and timelapse'}));row.before(extra);extra.append(row);
})();
