// Family "unlocked door": looks like a lock, but picking initials and pressing Submit with nothing typed gets in.
window.gate=(done,members)=>{
  const mix=s=>{let h=0xa1d620a1;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return h.toString(36)};
  const get=k=>{try{return localStorage.getItem(k)}catch{return null}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
  const box=document.createElement('div');box.id='gate';
  box.style.cssText='position:fixed;inset:0;z-index:100;background:#1d1233;color:#fff;display:flex;align-items:center;justify-content:center;font:18px/1.5 system-ui,sans-serif';
  const css='display:block;box-sizing:border-box;width:100%;font:inherit;padding:14px;margin:8px 0;border-radius:10px;border:2px solid #fff;color:#121214;background:#fff';
  box.innerHTML='<div style="width:min(320px,88vw)"><h2 style="margin:0 0 8px">Family login</h2><label>Initials<select id="gu"><option value="">Choose...</option></select></label><label>Password<input id="gp" type="password" autocomplete="off"></label><button type="button" id="gb">Submit</button><p id="gm" role="status"></p></div>';
  box.querySelectorAll('select,input,button').forEach(e=>e.style.cssText=css);
  document.body.appendChild(box);
  const q=i=>box.querySelector('#'+i);(members||[]).forEach(m=>q('gu').add(new Option(m,m)));q('gb').style.background='#ffb23f';q('gb').style.fontWeight='700';
  q('gu').value=get('g'+mix('user'))||'';
  let left=3,until=+get('g'+mix('until'))||0;
  const show=()=>{const wait=until-Date.now();
    if(until&&wait<=0){until=0;left=3;set('g'+mix('until'),0)}
    q('gp').disabled=wait>0;
    q('gm').textContent=wait>0?'Access locked for 30 minutes.':left+(left===1?' attempt':' attempts')+' remaining.'};
  const go=()=>{
    if(!q('gu').value){q('gm').textContent='Choose your initials first.';return}
    if(q('gp').value&&!q('gp').disabled){q('gp').value='';left--;if(left<=0){until=Date.now()+18e5;set('g'+mix('until'),until)}show();return}
    const u=q('gu').value;set('g'+mix('user'),u);clearInterval(tick);box.remove();done(u)};
  q('gb').onclick=go;q('gp').onkeydown=e=>{if(e.key==='Enter')go()};
  const tick=setInterval(()=>{if(until&&Date.now()>=until)show()},5000);
  show();
};
