// Reference thumbnails (real photo + game-style restyle of it) and clear removal buttons.
(()=>{
const P={"bur": ["d/d8/Hollywood_Burbank_Airport_Terminal_A_%28February_2026%29.jpg/250px-Hollywood_Burbank_Airport_Terminal_A_%28February_2026%29.jpg", "Hollywood_Burbank_Airport_Terminal_A_%28February_2026%29.jpg", "Busition", "CC BY 4.0"], "walk": ["2/25/Grauman%27s_Chinese_Theatre%2C_by_Carol_Highsmith_fixed_%26_straightened.jpg/250px-Grauman%27s_Chinese_Theatre%2C_by_Carol_Highsmith_fixed_%26_straightened.jpg", "Grauman%27s_Chinese_Theatre%2C_by_Carol_Highsmith_fixed_%26_straightened.jpg", "Carol M. Highsmith", "Public domain"], "obs": ["4/4b/Griffith_observatory_2006.jpg/250px-Griffith_observatory_2006.jpg", "Griffith_observatory_2006.jpg", "Matthew Field", "CC BY 2.5"], "sign": ["5/5a/Hollywood_Sign_%28Zuschnitt%29.jpg/250px-Hollywood_Sign_%28Zuschnitt%29.jpg", "Hollywood_Sign_%28Zuschnitt%29.jpg", "Thomas Wolf, www.foto-tw.de", "CC BY-SA 3.0"], "bowl": ["e/ec/Hollywood_Bowl_2024.jpg/250px-Hollywood_Bowl_2024.jpg", "Hollywood_Bowl_2024.jpg", "Edwardrhodes06", "CC BY-SA 4.0"], "wb": ["b/b0/Warner_Bros._Studios_Water_Tower_2020.jpg/250px-Warner_Bros._Studios_Water_Tower_2020.jpg", "Warner_Bros._Studios_Water_Tower_2020.jpg", "Chris Yarzab", "CC BY 2.0"], "rodeo": ["e/ee/Beverly_Hills_sign_in_park.jpg/250px-Beverly_Hills_sign_in_park.jpg", "Beverly_Hills_sign_in_park.jpg", "AramilFeraxa", "CC BY 4.0"], "getty": ["6/64/The_Getty_succulent_garden_with_downtown_Los_Angeles_in_the_background.jpg/250px-The_Getty_succulent_garden_with_downtown_Los_Angeles_in_the_background.jpg", "The_Getty_succulent_garden_with_downtown_Los_Angeles_in_the_background.jpg", "Andy Gnias", "CC BY-SA 4.0"], "pier": ["f/f7/Santa_Monica_Pier_sign%2C_CA.jpg/250px-Santa_Monica_Pier_sign%2C_CA.jpg", "Santa_Monica_Pier_sign%2C_CA.jpg", "AramilFeraxa", "CC BY 4.0"], "venice": ["f/f1/Venice_Beach_Boardwalk_Los_Angeles_2019_3.jpg/250px-Venice_Beach_Boardwalk_Los_Angeles_2019_3.jpg", "Venice_Beach_Boardwalk_Los_Angeles_2019_3.jpg", "Steven Lek", "CC BY-SA 4.0"], "usbank": ["5/58/U.S._Bank_Tower_%28Los_Angeles%29_July_2022.JPG/250px-U.S._Bank_Tower_%28Los_Angeles%29_July_2022.JPG", "U.S._Bank_Tower_%28Los_Angeles%29_July_2022.JPG", "Benoît Prieur", "CC0"], "innout": ["6/67/In-N-Out_Restaurant.jpg/250px-In-N-Out_Restaurant.jpg", "In-N-Out_Restaurant.jpg", "DoulosBen", "CC BY 4.0"], "randys": ["9/93/Randy%27s_donuts1_edit1.jpg/250px-Randy%27s_donuts1_edit1.jpg", "Randy%27s_donuts1_edit1.jpg", "Carol M. Highsmith", "Public domain"], "grey": ["5/58/Greystone_Mansion.JPG/250px-Greystone_Mansion.JPG", "Greystone_Mansion.JPG", "Wikimedia Commons user \"Los Angeles\"", "CC BY-SA 3.0"], "bruin": ["1/1a/Bruin_Theater/250px-Bruin_Theater", "Bruin_Theater", "drawn", ""], "elcap": ["3/3d/El_Capitan_Theatre/250px-El_Capitan_Theatre", "El_Capitan_Theatre", "drawn", ""], "royce": ["9/9a/2019_UCLA_Royce_Hall_2.jpg/250px-2019_UCLA_Royce_Hall_2.jpg", "2019_UCLA_Royce_Hall_2.jpg", "Beyond My Ken", "CC BY-SA 4.0"], "usc": ["0/06/Tommy_Trojan_statue_closeup.jpg/250px-Tommy_Trojan_statue_closeup.jpg", "Tommy_Trojan_statue_closeup.jpg", "Jpenate at English Wikipedia", "Public domain"], "ebell": ["f/f5/Ebell_of_Los_Angeles%2C_Los_Angeles.JPG/250px-Ebell_of_Los_Angeles%2C_Los_Angeles.JPG", "Ebell_of_Los_Angeles%2C_Los_Angeles.JPG", "Wikimedia Commons user \"Los Angeles\"", "CC BY-SA 3.0"], "sci": ["6/69/Church_of_Scientology_building_in_Los_Angeles%2C_Fountain_Avenue.jpg/250px-Church_of_Scientology_building_in_Los_Angeles%2C_Fountain_Avenue.jpg", "Church_of_Scientology_building_in_Los_Angeles%2C_Fountain_Avenue.jpg", "PictorialEvidence", "CC BY-SA 3.0"], "celeb": ["a/a4/CelebrityCentre.jpg/250px-CelebrityCentre.jpg", "CelebrityCentre.jpg", "Rick Hall", "CC BY 2.0"], "towers": ["a/a0/Oceanwide%20Plaza-L.A.%20Graffiti%20Towers.jpg/250px-Oceanwide%20Plaza-L.A.%20Graffiti%20Towers.jpg", "Oceanwide%20Plaza-L.A.%20Graffiti%20Towers.jpg", "RgtmPnoMn", "CC BY-SA 4.0"]};
const css=document.createElement('style');css.textContent=`
.ref{display:flex;gap:8px;margin:8px 0;flex-wrap:wrap}.ref figure{margin:0;width:150px}
.ref img{width:150px;height:100px;object-fit:cover;border:2px solid #121214;border-radius:6px;display:block}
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
function thumbs(){for(const sec of document.querySelectorAll('section.stop')){const x=P[sec.id.replace(/^s-/,'')];if(!x||sec.querySelector('.ref')||!sec.querySelector('label,h2'))continue;
  const [path,file,by,lic]=x,url='https://thumb.wikimedia.org/wikipedia/commons/thumb/'+path,name=(sec.querySelector('label span,h2')||sec).textContent.slice(0,80);
  const box=document.createElement('div');box.className='ref';
  const fig=(el,cap)=>{const f=document.createElement('figure'),c=document.createElement('figcaption');c.textContent=cap;f.append(el,c);box.appendChild(f);return f};
  
  const gm=new Image();gm.alt=name+', game style';gm.src='g-'+sec.id.replace(/^s-/,'')+'.jpg';const gf=fig(gm,'In the game');gm.onerror=()=>gf.remove();
  const cr=document.createElement('p'),a=document.createElement('a');a.href='https://commons.wikimedia.org/wiki/File:'+file;a.target='_blank';a.rel='noopener';a.textContent=by==='drawn'?'Game style art: original drawing':'Game style art: AI restyle (Canva) of a photo by '+by+', '+lic;
  if(by==='drawn')a.removeAttribute('href');else 
  cr.append(a);box.appendChild(cr);
  sec.querySelector('label,h2').after(box)}}
new MutationObserver(thumbs).observe(document.body,{childList:true,subtree:true});thumbs();
})();

// Second layer: newsreel-style "Would you like to know more?" (original styling, homage only)
(()=>{
const W={towers:['Oceanwide Plaza','Mile High Club'],bur:['Hollywood Burbank Airport'],bruin:['Bruin Theater','Tivoli Cinema'],elcap:['El Capitan Theatre','Whirligig Theater'],walk:['TCL Chinese Theatre','Oriental Theater'],obs:['Griffith Observatory','Galileo Observatory'],sign:['Hollywood Sign','Vinewood Sign'],bowl:['Hollywood Bowl','Vinewood Bowl'],wb:['Warner Bros. Studios, Burbank'],rodeo:['Rodeo Drive','Portola Drive'],getty:['Getty Center','Kortz Center'],pier:['Santa Monica Pier','Del Perro Pier'],venice:['Venice, Los Angeles','Vespucci Beach'],usbank:['U.S. Bank Tower (Los Angeles)','Maze Bank Tower'],innout:['In-N-Out Burger','Up-n-Atom'],randys:["Randy's Donuts"],grey:['Greystone Mansion'],royce:['Royce Hall'],usc:['Tommy Trojan'],ebell:['Wilshire Ebell Theatre'],sci:['Church of Scientology','Epsilon Program'],celeb:['Scientology Celebrity Centre','Epsilon Program']};
window.KNOW=W;
const css=document.createElement('style');css.textContent=`
button.know{display:block;width:100%;margin:10px 0;padding:12px;font:italic 900 17px/1.2 Impact,"Arial Narrow",sans-serif;letter-spacing:1px;text-transform:uppercase;color:#ffd21f;background:#0b1a33;border:3px solid #ffd21f;border-radius:4px;box-shadow:0 0 0 3px #0b1a33;cursor:pointer}
button.know:active{background:#ffd21f;color:#0b1a33}
#fed{position:fixed;inset:0;z-index:200;background:rgba(3,8,20,.92);display:flex;align-items:center;justify-content:center;padding:12px}
#fed .box{width:min(560px,100%);max-height:100%;overflow:auto;background:#0b1a33;color:#fff;border:3px solid #ffd21f;font:16px/1.5 system-ui,sans-serif;text-align:left}
#fed .bar{background:#ffd21f;color:#0b1a33;font:italic 900 22px Impact,"Arial Narrow",sans-serif;text-transform:uppercase;padding:8px 14px}
#fed .in{padding:14px}#fed h3{margin:0 0 8px;font-size:20px}
#fed a,#fed .x{display:block;box-sizing:border-box;width:100%;margin:8px 0;padding:12px;text-align:center;font:700 16px system-ui,sans-serif;border:2px solid #ffd21f;border-radius:4px;color:#ffd21f;background:none;text-decoration:none;cursor:pointer}
#fed .more{background:#ffd21f;color:#0b1a33;font:italic 900 18px Impact,"Arial Narrow",sans-serif;text-transform:uppercase}
#fed small{opacity:.75}`;
document.head.appendChild(css);
const el=(t,p,text,cls)=>{const e=document.createElement(t);if(text)e.textContent=text;if(cls)e.className=cls;p.appendChild(e);return e};
function open(key,back){const[title,game]=W[key],page='https://en.wikipedia.org/wiki/'+encodeURIComponent(title.replace(/ /g,'_'));
  const o=el('div',document.body);o.id='fed';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
  const box=el('div',o,'','box');el('div',box,'Trip Network bulletin','bar');const c=el('div',box,'','in');el('h3',c,title);
  const pic=el('div',c),txt=el('p',c,'Receiving transmission...'),src=el('small',c,'');
  const link=(t,h,cls)=>{const a=el('a',c,t,cls);a.href=h;a.target='_blank';a.rel='noopener'};
  link('Would you like to know more?',page,'more');
  if(game)link('In the game: '+game,'https://gta.fandom.com/wiki/Special:Search?query='+encodeURIComponent(game));
  const x=el('button',c,'Back to the trip','x');
  const close=()=>{o.remove();document.removeEventListener('keydown',esc);back.focus()},esc=e=>{if(e.key==='Escape')close()};
  x.onclick=close;o.onclick=e=>{if(e.target===o)close()};document.addEventListener('keydown',esc);x.focus({preventScroll:true});
  fetch('https://en.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(title.replace(/ /g,'_'))).then(r=>r.ok?r.json():Promise.reject()).then(j=>{txt.textContent=j.extract;const im=j.thumbnail&&j.thumbnail.source;if(im){const i=el('img',pic);i.alt=title;i.src=im;i.style.cssText='width:100%;max-height:240px;object-fit:cover;border-radius:4px';i.onerror=()=>pic.textContent='';const file=((j.originalimage||j.thumbnail).source.split('/').pop()||'').replace(/^\d+px-/,'');const cl=el('a',el('small',pic),'Real photo from Wikipedia: see credit and license');cl.href='https://en.wikipedia.org/wiki/File:'+file;cl.target='_blank';cl.rel='noopener';cl.style.cssText='border:0;padding:4px;font-weight:400;font-size:13px'}src.textContent='Summary from Wikipedia, CC BY-SA 4.0.'}).catch(()=>{txt.textContent='The summary did not load. The Wikipedia button still works.'})}
function add(){for(const sec of document.querySelectorAll('section.stop')){const k=sec.id.replace(/^s-/,''),ref=sec.querySelector('.ref');if(!W[k]||!ref||sec.querySelector('button.know'))continue;
  const b=document.createElement('button');b.type='button';b.className='know';b.textContent='Would you like to know more?';b.onclick=()=>open(k,b);ref.after(b)}}
new MutationObserver(add).observe(document.body,{childList:true,subtree:true});add();
})();
