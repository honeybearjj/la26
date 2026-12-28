// Disclosed usage log. Sends only: asset ID, random install number, site address, date (server side).
// Never sends the page path or the private trip key. Blank COLLECTOR = off.
(()=>{const COLLECTOR='';
const mix=s=>{let h=0xa1d620a1;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return h.toString(36)};
const a=document.currentScript.dataset.asset;if(!COLLECTOR)return;
try{const day=new Date().toISOString().slice(0,10);if(localStorage.getItem('hb'+mix(a))===day)return;
let n=localStorage.getItem('hb-install');if(!n){n=crypto.randomUUID();localStorage.setItem('hb-install',n)}
localStorage.setItem('hb'+mix(a),day);
fetch(COLLECTOR,{method:'POST',mode:'no-cors',body:JSON.stringify({a,n,h:location.host})}).catch(()=>{})}catch(e){}})();
