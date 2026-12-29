// Asset HB-2026-4D8D0BB7F2 | Required Notice: Copyright 2026 Honeybear Jiu Jitsu | Non-commercial use only (CC BY-NC 4.0).
// Game-style thumbnails: redraws each uploaded food photo with flat color and ink outlines. Originals are not changed.
(()=>{
const done=new Map(),key=s=>{let h=0xa1d620a1;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return h.toString(36)};
function toon(img){
  const k=Math.min(1,360/Math.max(img.naturalWidth,img.naturalHeight)),w=Math.round(img.naturalWidth*k),h=Math.round(img.naturalHeight*k);
  const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.drawImage(img,0,0,w,h);
  const d=g.getImageData(0,0,w,h),p=d.data,L=new Float32Array(w*h);
  for(let j=0;j<w*h;j++)L[j]=.3*p[j*4]+.59*p[j*4+1]+.11*p[j*4+2];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const j=y*w+x,q=j*4;
    let edge=0;if(x&&y&&x<w-1&&y<h-1){const a=L[j-w-1],b=L[j-w],e=L[j-w+1],f=L[j-1],m=L[j+1],n=L[j+w-1],o=L[j+w],r=L[j+w+1];
      edge=Math.hypot(e+2*m+r-a-2*f-n,n+2*o+r-a-2*b-e)}
    for(let z=0;z<3;z++){let v=L[j]+(p[q+z]-L[j])*1.45;v=(v-128)*1.15+136;p[q+z]=edge>150?18:Math.round(Math.max(0,Math.min(255,v))/51)*51}}
  g.putImageData(d,0,0);g.lineWidth=6;g.strokeStyle='#121214';g.strokeRect(0,0,w,h);return c.toDataURL('image/jpeg',.85)}
function run(){for(const img of document.querySelectorAll('.thumbs figure img:not([data-toon])')){
  if(!img.complete||!img.naturalWidth){img.addEventListener('load',run,{once:true});continue}
  img.dataset.toon=1;try{const k=key(img.src);if(!done.has(k))done.set(k,toon(img));img.src=done.get(k)}catch{}}}
new MutationObserver(run).observe(document.body,{childList:true,subtree:true});run();
})();
