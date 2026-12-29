// Asset HB-2026-A71C3E90D4 | Required Notice: Copyright 2026 Honeybear Jiu Jitsu | Non-commercial use only (CC BY-NC 4.0).
// "Open now" for the family food page, judged by Los Angeles time. Hours arrive with the signed-in data; none are stored here.
(()=>{
const DAYS=['2026-12-28','2026-12-29','2026-12-30','2026-12-31','2027-01-01','2027-01-02'];
const mix=s=>{let h=0xa1d620a1;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return h.toString(36)};
const fmt=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Los_Angeles',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
const now=()=>{const p=Object.fromEntries(fmt.formatToParts(new Date()).map(x=>[x.type,x.value]));return{day:p.year+'-'+p.month+'-'+p.day,min:+p.hour*60+ +p.minute}};
const mins=v=>{const[h,m]=v.split(':');return h*60+ +(m||0)};
const spans=s=>s.replace('?','').split(',').filter(Boolean).map(r=>r.split('-').map(mins));
const clock=m=>{const h=Math.floor(m/60)%24,mm=m%60;return(h%12||12)+(mm?':'+String(mm).padStart(2,'0'):'')+(h<12?'a':'p')};
function state(o){
  if(o==='gone')return['closed','Reported permanently closed'];
  if(!Array.isArray(o))return['check','Check hours'];
  const{day,min}=now(),i=DAYS.indexOf(day);
  const late=i>0&&o[i-1][0]!=='?'&&o[i-1]!=='x'?spans(o[i-1]).find(([,b])=>b>1440&&min<b-1440):null;
  if(late)return['open','Open now · until '+clock(late[1])];
  if(i<0)return['check','Check hours'];
  const s=o[i];
  if(s==='x')return['closed','Closed now'];
  if(s[0]==='?')return['check','Check hours'+(s.length>1?' · usually '+spans(s).map(([a,b])=>clock(a)+'-'+clock(b)).join(', '):'')];
  const open=spans(s).find(([a,b])=>min>=a&&min<b);
  if(open)return['open','Open now · until '+clock(open[1])];
  const next=spans(s).find(([a])=>a>min);
  return['closed','Closed now'+(next?' · opens '+clock(next[0]):'')];
}
const id=x=>'p-'+x.n.replace(/[^A-Za-z0-9]+/g,'-'),of=x=>state(((window.HOURS||{})[id(x)]||{}).o);
const css=document.createElement('style');css.dataset.k=mix('HB-2026-A71C3E90D4');
css.textContent='.opn{display:inline-block;font-weight:700;font-size:14px;border:2px solid;border-radius:8px;padding:2px 9px;margin:0 0 0 6px}.opn.open{color:#1d7a3a}.opn.closed{color:#b03a2e}.opn.check{color:#8a6100}@media(prefers-color-scheme:dark){.opn.open{color:#6fdc8c}.opn.closed{color:#ff9b8f}.opn.check{color:#f2c14e}}';
document.head.appendChild(css);
window.openBadge=x=>{const[k,t]=of(x);return'<span class="opn '+k+'" data-p="'+id(x)+'">'+t+'</span>'};
window.openOk=x=>{const e=document.getElementById('op');return!e||!e.value||of(x)[0]==='open'};
let shown='';
const key=()=>R.map(x=>of(x)[0]).join();
function tick(force){
  const k=key(),sel=document.getElementById('op');
  if(force||(sel&&sel.value&&k!==shown))draw();
  else for(const e of document.querySelectorAll('.opn')){const x=R.find(v=>id(v)===e.dataset.p),[c,t]=of(x);e.className='opn '+c;e.textContent=t}
  shown=k;
}
addEventListener('hours',()=>tick(true));
document.getElementById('op').addEventListener('change',()=>tick(true));
setInterval(()=>tick(),30000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});
tick(true);
})();
