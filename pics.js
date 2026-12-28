// Reference thumbnails (real photo + game-style filter of it) and clear removal buttons.
(()=>{
const P={"bur": ["d/d8/Hollywood_Burbank_Airport_Terminal_A_%28February_2026%29.jpg/250px-Hollywood_Burbank_Airport_Terminal_A_%28February_2026%29.jpg", "Hollywood_Burbank_Airport_Terminal_A_%28February_2026%29.jpg", "Busition", "CC BY 4.0"], "walk": ["2/25/Grauman%27s_Chinese_Theatre%2C_by_Carol_Highsmith_fixed_%26_straightened.jpg/250px-Grauman%27s_Chinese_Theatre%2C_by_Carol_Highsmith_fixed_%26_straightened.jpg", "Grauman%27s_Chinese_Theatre%2C_by_Carol_Highsmith_fixed_%26_straightened.jpg", "Carol M. Highsmith", "Public domain"], "obs": ["4/4b/Griffith_observatory_2006.jpg/250px-Griffith_observatory_2006.jpg", "Griffith_observatory_2006.jpg", "Matthew Field", "CC BY 2.5"], "sign": ["5/5a/Hollywood_Sign_%28Zuschnitt%29.jpg/250px-Hollywood_Sign_%28Zuschnitt%29.jpg", "Hollywood_Sign_%28Zuschnitt%29.jpg", "Thomas Wolf, www.foto-tw.de", "CC BY-SA 3.0"], "bowl": ["e/ec/Hollywood_Bowl_2024.jpg/250px-Hollywood_Bowl_2024.jpg", "Hollywood_Bowl_2024.jpg", "Edwardrhodes06", "CC BY-SA 4.0"], "wb": ["b/b0/Warner_Bros._Studios_Water_Tower_2020.jpg/250px-Warner_Bros._Studios_Water_Tower_2020.jpg", "Warner_Bros._Studios_Water_Tower_2020.jpg", "Chris Yarzab", "CC BY 2.0"], "rodeo": ["e/ee/Beverly_Hills_sign_in_park.jpg/250px-Beverly_Hills_sign_in_park.jpg", "Beverly_Hills_sign_in_park.jpg", "AramilFeraxa", "CC BY 4.0"], "getty": ["6/64/The_Getty_succulent_garden_with_downtown_Los_Angeles_in_the_background.jpg/250px-The_Getty_succulent_garden_with_downtown_Los_Angeles_in_the_background.jpg", "The_Getty_succulent_garden_with_downtown_Los_Angeles_in_the_background.jpg", "Andy Gnias", "CC BY-SA 4.0"], "pier": ["f/f7/Santa_Monica_Pier_sign%2C_CA.jpg/250px-Santa_Monica_Pier_sign%2C_CA.jpg", "Santa_Monica_Pier_sign%2C_CA.jpg", "AramilFeraxa", "CC BY 4.0"], "venice": ["f/f1/Venice_Beach_Boardwalk_Los_Angeles_2019_3.jpg/250px-Venice_Beach_Boardwalk_Los_Angeles_2019_3.jpg", "Venice_Beach_Boardwalk_Los_Angeles_2019_3.jpg", "Steven Lek", "CC BY-SA 4.0"], "usbank": ["5/58/U.S._Bank_Tower_%28Los_Angeles%29_July_2022.JPG/250px-U.S._Bank_Tower_%28Los_Angeles%29_July_2022.JPG", "U.S._Bank_Tower_%28Los_Angeles%29_July_2022.JPG", "Benoît Prieur", "CC0"], "innout": ["6/67/In-N-Out_Restaurant.jpg/250px-In-N-Out_Restaurant.jpg", "In-N-Out_Restaurant.jpg", "DoulosBen", "CC BY 4.0"], "randys": ["9/93/Randy%27s_donuts1_edit1.jpg/250px-Randy%27s_donuts1_edit1.jpg", "Randy%27s_donuts1_edit1.jpg", "Carol M. Highsmith", "Public domain"], "grey": ["5/58/Greystone_Mansion.JPG/250px-Greystone_Mansion.JPG", "Greystone_Mansion.JPG", "Wikimedia Commons user \"Los Angeles\"", "CC BY-SA 3.0"], "royce": ["9/9a/2019_UCLA_Royce_Hall_2.jpg/250px-2019_UCLA_Royce_Hall_2.jpg", "2019_UCLA_Royce_Hall_2.jpg", "Beyond My Ken", "CC BY-SA 4.0"], "usc": ["0/06/Tommy_Trojan_statue_closeup.jpg/250px-Tommy_Trojan_statue_closeup.jpg", "Tommy_Trojan_statue_closeup.jpg", "Jpenate at English Wikipedia", "Public domain"], "ebell": ["f/f5/Ebell_of_Los_Angeles%2C_Los_Angeles.JPG/250px-Ebell_of_Los_Angeles%2C_Los_Angeles.JPG", "Ebell_of_Los_Angeles%2C_Los_Angeles.JPG", "Wikimedia Commons user \"Los Angeles\"", "CC BY-SA 3.0"], "sci": ["6/69/Church_of_Scientology_building_in_Los_Angeles%2C_Fountain_Avenue.jpg/250px-Church_of_Scientology_building_in_Los_Angeles%2C_Fountain_Avenue.jpg", "Church_of_Scientology_building_in_Los_Angeles%2C_Fountain_Avenue.jpg", "PictorialEvidence", "CC BY-SA 3.0"], "celeb": ["a/a4/CelebrityCentre.jpg/250px-CelebrityCentre.jpg", "CelebrityCentre.jpg", "Rick Hall", "CC BY 2.0"]};
const css=document.createElement('style');css.textContent=`
.ref{display:flex;gap:8px;margin:8px 0;flex-wrap:wrap}.ref figure{margin:0;width:150px}
.ref img,.ref canvas{width:150px;height:100px;object-fit:cover;border:2px solid #121214;border-radius:6px;display:block}
.ref figcaption{font-size:12px}.ref p{width:100%;margin:0;font-size:11px}
button.rm{background:#fff!important;color:#b00020!important;border:2px solid #b00020!important;font-weight:700}
button.rm::before{content:"\\2715  "}
button.rm.arm{background:#b00020!important;color:#fff!important}
button.rm.arm::after{content:" to DELETE"}
.going{outline:4px solid #b00020;outline-offset:2px;border-radius:6px}.going img{opacity:.4}`;
document.head.appendChild(css);
function mark(){for(const b of document.querySelectorAll('button')){
  const t=b.textContent,a=t==='Tap again';if(t==='Remove'||a){b.classList.add('rm');b.classList.toggle('arm',a);
    const box=b.closest('figure,.rev');if(box)box.classList.toggle('going',a)}}}
new MutationObserver(mark).observe(document.body,{childList:true,subtree:true,characterData:true});mark();
// Poster look: stronger colour, flat tones, inked edges
function game(img,c){const W=c.width=300,H=c.height=200,g=c.getContext('2d',{willReadFrequently:true});
  const s=Math.max(W/img.width,H/img.height);g.drawImage(img,(W-img.width*s)/2,(H-img.height*s)/2,img.width*s,img.height*s);
  const d=g.getImageData(0,0,W,H),p=d.data,l=new Float32Array(W*H);
  for(let i=0;i<W*H;i++)l[i]=p[4*i]*.3+p[4*i+1]*.59+p[4*i+2]*.11;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,o=4*i;
    let e=0;if(x&&y&&x<W-1&&y<H-1){const gx=l[i-W+1]+2*l[i+1]+l[i+W+1]-l[i-W-1]-2*l[i-1]-l[i+W-1],gy=l[i+W-1]+2*l[i+W]+l[i+W+1]-l[i-W-1]-2*l[i-W]-l[i-W+1];e=Math.hypot(gx,gy)}
    for(let k=0;k<3;k++){let v=l[i]+(p[o+k]-l[i])*1.5;v=(v-128)*1.15+128+[14,4,-10][k];v=Math.round(Math.max(0,Math.min(255,v))/51)*51;p[o+k]=e>150?v*.2:v}}
  g.putImageData(d,0,0)}
function thumbs(){for(const sec of document.querySelectorAll('section.stop')){const x=P[sec.id.replace(/^s-/,'')];if(!x||sec.querySelector('.ref')||!sec.querySelector('label,h2'))continue;
  const [path,file,by,lic]=x,url='https://thumb.wikimedia.org/wikipedia/commons/thumb/'+path,name=(sec.querySelector('label span,h2')||sec).textContent.slice(0,80);
  const box=document.createElement('div');box.className='ref';
  const fig=(el,cap)=>{const f=document.createElement('figure'),c=document.createElement('figcaption');c.textContent=cap;f.append(el,c);box.appendChild(f);return f};
  const real=new Image();real.alt=name;real.loading='lazy';real.src=url;fig(real,'Real');
  const cv=document.createElement('canvas'),gf=fig(cv,'Game style');
  const src=new Image();src.crossOrigin='anonymous';src.onload=()=>{try{game(src,cv)}catch{gf.remove()}};src.onerror=()=>gf.remove();src.src=url+'?g';
  const cr=document.createElement('p'),a=document.createElement('a');a.href='https://commons.wikimedia.org/wiki/File:'+file;a.target='_blank';a.rel='noopener';a.textContent='Photo: '+by+', '+lic;
  cr.append(a,document.createTextNode('. Game style: a filtered copy of this photo, same license.'));box.appendChild(cr);
  sec.querySelector('label,h2').after(box)}}
new MutationObserver(thumbs).observe(document.body,{childList:true,subtree:true});thumbs();
})();
