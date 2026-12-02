/* ===== DATA: [year, date, group, place, title, text] ===== */
const G={asia:'Asia',usa:'Americas',london:'London',paris:'Paris',belgium:'Belgium',spain:'Spain & Biarritz'};
const Y={1888:['Around the World','Hong Kong → Japan → America → London'],
1889:['London to Paris','La Solidaridad, the Exposition & Morga'],
1890:['Brussels & Madrid','Writing, essays & the Calamba dispute'],
1891:['The Final Chapter','Biarritz → Ghent → Hong Kong']};
const E=[
[1888,'Feb 3','asia','Aboard the Zafiro','Departure from the Philippines','Rizal left on the Spanish steamer Zafiro because of threats and pressure after publishing Noli Me Tángere. Worried for his family’s safety, he chose to continue his reform efforts abroad.'],
[1888,'Feb 8','asia','Hong Kong','Arrival in Hong Kong','He observed the culture, customs, businesses, and daily lives of the Chinese, comparing Asian societies with conditions in the Philippines.'],
[1888,'Feb 18–20','asia','Macao','Visit to Macao','With his friend José María Basa, he explored the city, its establishments and churches, before returning to Hong Kong.'],
[1888,'Feb 28','asia','Yokohama','Arrival in Japan','Aboard the American steamer Oceanic, he admired Japan’s natural beauty, cleanliness, discipline, and the politeness of its people.'],
[1888,'March','asia','Japan','Meeting O-Sei-San','He met Seiko Usui, who helped him understand Japanese culture and language. He grew fond of her but chose to continue his journey.'],
[1888,'Apr 28','usa','San Francisco','Arrival in the United States','Aboard the Belgic, he was first quarantined with other passengers. He admired the country’s progress but noticed racial discrimination.'],
[1888,'May','usa','Across America','Journey Across the United States','By train he visited many cities, admiring American industry and infrastructure, yet was disappointed by racism that contradicted ideals of freedom and equality.'],
[1888,'May 25','london','London','Arrival in London','He chose London for its historical resources, especially the British Museum, where he researched Philippine history and annotated Morga’s Sucesos de las Islas Filipinas.'],
[1889,'Feb 15','spain','Barcelona','La Solidaridad Is Founded','Founded by Graciano López Jaena, it became the newspaper of the Propaganda Movement, exposing abuses and asking for equal rights and reforms. Rizal became a contributor.'],
[1889,'Feb 22','london','London','Letter to the Young Women of Malolos','He admired their courage in seeking to study Spanish despite opposition from religious authorities, and urged women to be educated, think independently, and teach good values.'],
[1889,'Mar 19','paris','Paris','Arrival in Paris','He continued annotating Morga’s book and met other Filipino intellectuals who promoted unity and nationalism.'],
[1889,'Mar 25','paris','Paris','“Los Agricultores Filipinos”','Published in La Solidaridad, it described the hardships and unfair treatment of Filipino farmers under colonial rule.'],
[1889,'May','paris','Paris','Paris Universal Exposition','He saw this world showcase of science, technology, industry and art, whose famous attraction was the new Eiffel Tower, and learned the value of education and modernization.'],
[1889,'1889','paris','Paris','Kidlat Club & Indios Bravos','The Kidlat Club was a temporary social group; Indios Bravos promoted Filipino pride, unity and confidence, strengthening identity among those abroad.'],
[1889,'May 15','paris','Paris','“Los Viajes”','Writing as Laong Laan, he argued that traveling and learning from other civilizations helps societies progress.'],
[1889,'July','paris','Paris','Research on Morga’s Book','He aimed to show that Filipinos had an organized society and culture before Spain arrived. On July 23 he told Blumentritt the work was at the press; it was published in 1890.'],
[1889,'Jul 31','paris','Paris','“Una Profanación”','He protested the denial of Christian burial to his brother-in-law Mariano Herbosa, who died in a cholera epidemic, as religious discrimination and abuse of authority.'],
[1889,'October','paris','Paris','“The Philippines a Century Hence”','Serialized until February 1890, it warned that ignoring Filipino demands for reform could eventually lead to independence.'],
[1890,'February','belgium','Brussels','Arrival in Brussels','He chose Brussels because it was cheaper and more peaceful than Paris. In a boarding house he focused on El Filibusterismo and his La Solidaridad articles.'],
[1890,'April','belgium','Brussels','A New Tagalog Spelling','Sobre la Nueva Ortografía de la Lengua Tagala proposed a simpler spelling based on Filipino pronunciation, making reading and writing easier.'],
[1890,'Jul–Sep','belgium','Brussels','“Sobre la Indolencia del Filipino”','Serialized in La Solidaridad, it argued that so-called Filipino indolence came from colonial conditions, not national character.'],
[1890,'1890','belgium','Brussels · Calamba','Calamba Agrarian Dispute','News arrived that the land dispute was worsening as Dominican friars threatened his family and other tenants with eviction.'],
[1890,'August','spain','Madrid','Departure for Madrid','Despite warnings of danger, he went to Madrid to seek justice and legal help for Calamba.'],
[1891,'February','spain','Biarritz','Arrival in Biarritz','He stayed at the Boustead villa and is said to have proposed to Nellie Boustead; it ended when he refused to convert to Catholicism, a condition of her family.'],
[1891,'Mar 29','spain','Biarritz','El Filibusterismo Manuscript Finished','The sequel to Noli was darker and more political, dedicated to the priests Gomez, Burgos and Zamora (GOMBURZA), executed in 1872.'],
[1891,'March','belgium','Brussels','Return to Brussels','Money was running low and the Calamba dispute weighed on his family as he looked for a cheap printer.'],
[1891,'1891','belgium','Brussels','News About Leonor Rivera','He learned that Leonor Rivera, his longtime fiancée, had married English railway engineer Henry Kipping; her mother had reportedly blocked their letters.'],
[1891,'July','belgium','Ghent','Move to Ghent','Printing was cheaper, so he arranged to print the novel with the F. Meyer-Van Loo press.'],
[1891,'August','belgium','Ghent','Help from Valentin Ventura','Printing stopped when funds ran out and he reportedly pawned his jewelry. Ventura sent money, and Rizal thanked him with the original manuscript and a printed copy.'],
[1891,'Sep 18','belgium','Ghent','El Filibusterismo Published','Rizal sent copies to friends and reformers, including Blumentritt and Marcelo H. del Pilar. The book exposed colonial abuses and the failure of peaceful reform.'],
[1891,'October','paris','Ghent → Marseille','Departure from Europe','He left Ghent for Paris, then traveled to Marseille and boarded a ship for Hong Kong, ending his second stay in Europe.'],
[1891,'November','asia','Hong Kong','Arrival in Hong Kong','He planned to practice medicine, and his family, evicted from Calamba, joined him there, beginning his next phase.']
];
const IC=[1,3,4,3,1,2,2,3,3,4,4,2,3,1,3,2,1,1,2,2,0,2,3,4,6,10,4,9,8,4,10,9]; /* photos per event: images/NN-1.webp, NN-2.webp ... */
const src=(k,j)=>{const n=String(k+1).padStart(2,'0')+'-'+j;return (window.PACK&&PACK[n])||'images/'+n+'.webp'};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];

/* ===== HERO TITLE: letter-by-letter reveal ===== */
(()=>{const t=$('#title');let i=0;
t.innerHTML=t.textContent.trim().split(/\s+/).map(w=>`<span class="w">${[...w].map(c=>`<i style="--i:${i++}">${c}</i>`).join('')}</span>`).join(' ')})();

/* ===== HERO PARTICLES (react to the mouse) ===== */
(()=>{const c=$('#fx'),x=c.getContext('2d'),m={x:-999,y:-999};let w,h,P=[],on=true;
const rs=()=>{w=c.width=c.offsetWidth;h=c.height=c.offsetHeight;
P=Array.from({length:Math.min(90,w/14|0)},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*2+.4,v:Math.random()*.4+.15,a:Math.random()*.6+.2}))};
rs();addEventListener('resize',rs);
c.parentNode.addEventListener('mousemove',e=>{const b=c.getBoundingClientRect();m.x=e.clientX-b.left;m.y=e.clientY-b.top});
new IntersectionObserver(e=>on=e[0].isIntersecting).observe(c);
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
(function f(){if(on){x.clearRect(0,0,w,h);
for(const p of P){const dx=p.x-m.x,dy=p.y-m.y,d=Math.hypot(dx,dy);
if(d<120&&d>0){p.x+=dx/d*2;p.y+=dy/d*2}
p.y-=p.v;if(p.y<-5){p.y=h+5;p.x=Math.random()*w}
x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fillStyle=`rgba(245,211,122,${p.a})`;x.fill()}
for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const d=Math.hypot(P[i].x-P[j].x,P[i].y-P[j].y);
if(d<90){x.strokeStyle=`rgba(245,211,122,${.18*(1-d/90)})`;x.beginPath();x.moveTo(P[i].x,P[i].y);x.lineTo(P[j].x,P[j].y);x.stroke()}}}
requestAnimationFrame(f)})()})();

/* ===== BUILD TIMELINE ===== */
const tl=$('#tl'),chips=$('#chips');
for(const y in Y){const s=document.createElement('section');s.className='yr';s.id='year'+y;
s.innerHTML=`<div class="ghost">${y}</div><h2>${y}</h2><p class="sub">${Y[y][0]} · ${Y[y][1]}</p>`+
E.filter(e=>e[0]==y).map(e=>`<article class="ev" tabindex="0" role="button" data-i="${E.indexOf(e)}" data-g="${e[2]}" data-p="${e[3]} · ${y}">${IC[E.indexOf(e)]?`<img class="cv" loading="lazy" alt="" src="${src(E.indexOf(e),1)}">`:''}<span class="dt">${e[1]==y?y:e[1]+', '+y}</span><h3>${e[4]}</h3><p>${e[5]}</p><span class="pl">${e[3]}</span><span class="more">View →</span></article>`).join('');
tl.append(s)}

/* ===== FILTER BY PLACE ===== */
function layout(){$$('.yr').forEach(s=>{let n=0;
s.querySelectorAll('.ev:not(.hide)').forEach(e=>e.classList.toggle('r',n++%2===1));
s.classList.toggle('hide',!n)})}
chips.innerHTML=`<button class="on" data-f="all">All stops</button>`+Object.entries(G).map(([k,v])=>`<button data-f="${k}">${v}</button>`).join('');
chips.onclick=e=>{const b=e.target.closest('button');if(!b)return;
$$('.chips button').forEach(x=>x.classList.toggle('on',x===b));
$$('.ev').forEach(v=>v.classList.toggle('hide',b.dataset.f!=='all'&&v.dataset.g!==b.dataset.f));
layout();$('.yr:not(.hide)')?.scrollIntoView()};
layout();

/* ===== 3D TILT + GLOW ON CARDS ===== */
tl.addEventListener('mousemove',e=>{const c=e.target.closest('.ev');if(!c)return;
const r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;
c.style.setProperty('--mx',px*100+'%');c.style.setProperty('--my',py*100+'%');
c.style.transform=`perspective(800px) rotateY(${(px-.5)*6}deg) rotateX(${(.5-py)*6}deg) translateY(-6px)`});
tl.addEventListener('mouseout',e=>{const c=e.target.closest('.ev');if(c)c.style.transform=''});

/* ===== SCROLL EFFECTS ===== */
const reveal=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('show')),{threshold:.15});
$$('.ev').forEach(e=>reveal.observe(e));

const bar=$('#bar'),up=$('#up'),ghosts=$$('.ghost');
addEventListener('scroll',()=>{const d=document.documentElement;
bar.style.width=d.scrollTop/(d.scrollHeight-innerHeight)*100+'%';
up.classList.toggle('on',d.scrollTop>500);
ghosts.forEach(g=>{const r=g.parentNode.getBoundingClientRect();g.style.transform=`translateY(${-r.top*.12}px)`})},{passive:true});
up.onclick=()=>scrollTo({top:0,behavior:'smooth'});

/* "You are here" tracker + active nav link */
const where=$('#where');
const spot=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){where.textContent=e.target.dataset.p;where.classList.add('on')}}),{rootMargin:'-45% 0px -45% 0px'});
$$('.ev').forEach(e=>spot.observe(e));
const navObs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){
$$('nav li a').forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id));
if(!/^year/.test(e.target.id))where.classList.remove('on')}}),{rootMargin:'-40% 0px -55% 0px'});
$$('#globe,#intro,.yr,#summary').forEach(s=>navObs.observe(s));

/* Count-up numbers */
const cnt=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cnt.unobserve(e.target);
const t=+e.target.dataset.t,t0=performance.now();
(function s(n){const p=Math.min((n-t0)/1400,1);e.target.textContent=Math.round(t*(1-Math.pow(1-p,3)));p<1&&requestAnimationFrame(s)})(t0)}));
$$('.n').forEach(n=>cnt.observe(n));

/* ===== CLICK A CARD: page dims, then the photo zooms out into view ===== */
const M=document.createElement('div');M.id='modal';
M.innerHTML=`<div class="box"><figure><img alt=""><div class="ph"></div><button class="nv pv" aria-label="Previous photo">‹</button><button class="nv nx" aria-label="Next photo">›</button><div class="th"></div></figure><div class="tx"><button class="x" aria-label="Close">×</button><span class="dt"></span><h3></h3><p></p><span class="pl"></span><span class="ct"></span><div class="en"><button class="pe">‹ Previous event</button><button class="ne">Next event ›</button></div></div></div>`;
document.body.append(M);
const im=M.querySelector('img'),ph=M.querySelector('.ph'),th=M.querySelector('.th');let cur=0,pj=1;
const kOf=()=>+$$('.ev:not(.hide)')[cur].dataset.i;
function photo(j){const k=kOf(),n=IC[k];pj=n?(j+n-1)%n+1:0;
im.style.display=n?'block':'none';ph.style.display=n?'none':'grid';
M.querySelectorAll('.nv').forEach(b=>b.style.display=n>1?'':'none');
if(n){im.onerror=()=>{im.style.display='none';ph.style.display='grid'};im.src=src(k,pj)}
th.innerHTML=n>1?Array.from({length:n},(_,x)=>`<img src="${src(k,x+1)}" data-j="${x+1}" class="${x+1==pj?'on':''}" alt="">`).join(''):'';
const t=n?im:ph;t.classList.remove('z');void t.offsetWidth;t.classList.add('z');
M.querySelector('.ct').textContent=n>1?`Photo ${pj} of ${n}`:''}
function openAt(i){const L=$$('.ev:not(.hide)');cur=(i+L.length)%L.length;const c=L[cur],e=E[c.dataset.i];
M.querySelector('.dt').textContent=c.querySelector('.dt').textContent;
M.querySelector('h3').textContent=e[4];M.querySelector('.tx p').textContent=e[5];M.querySelector('.pl').textContent=e[3];
ph.innerHTML=`<div><b>${e[3]}</b><span>${e[0]}</span></div>`;
M.classList.remove('on');void M.offsetWidth;M.classList.add('on');document.body.classList.add('zoomed');photo(1)}
function closeM(){M.classList.remove('on');document.body.classList.remove('zoomed')}
const idx=c=>$$('.ev:not(.hide)').indexOf(c);
tl.addEventListener('click',e=>{const c=e.target.closest('.ev');if(c)openAt(idx(c))});
tl.addEventListener('keydown',e=>{const c=e.target.closest('.ev');if(c&&(e.key==='Enter'||e.key===' ')){e.preventDefault();openAt(idx(c))}});
M.onclick=e=>{const t=e.target;
if(t===M||t.closest('.x'))closeM();
else if(t.closest('.pv'))photo(pj-1);else if(t.closest('.nx'))photo(pj+1);
else if(t.closest('.pe'))openAt(cur-1);else if(t.closest('.ne'))openAt(cur+1);
else if(t.dataset.j)photo(+t.dataset.j)};
addEventListener('keydown',e=>{if(!M.classList.contains('on'))return;
if(e.key==='Escape')closeM();
if(e.key==='ArrowLeft')IC[kOf()]>1?photo(pj-1):openAt(cur-1);
if(e.key==='ArrowRight')IC[kOf()]>1?photo(pj+1):openAt(cur+1)});

/* ===== INTERACTIVE GLOBE (drag to spin, click pins, play the journey) ===== */
const LAND=`-9,37 -9,43 -2,43.5 -4.7,48.4 -1.5,48.7 1.5,50.5 4,51.5 8,53.6 8,56 10.5,57.7 10,55 12,54.2 19,54.5 21,57 24,59.4 28,60 22,60.2 21.5,63 25,65.5 22,65.7 17,62 18.5,60 16.5,56.5 13,55.5 11.5,58.5 8,58 5,62 14,67 20,70 28,71 40,67 44,68 60,69 70,73 80,73 100,77.5 113,74 130,71 150,71 170,70 180,68 180,65 170,60 163,57 156,51 155,57 143,59 135,54 140,48 131,43 129,41 129,36 126,34.5 126,38 121,39 122,41 118,39 122,37 120,34 122,30 120,26 114,22.5 108,21.5 106,19 109,12 105,9 101,13 99,10 100,6 103,1.4 101,2.5 98,8 98,16 94,17 91,22 87,21.5 80,15 80,10 77.5,8 73,17 72.5,21 69,22.5 67,25 62,25 57,25.5 56.5,27 52,27.5 50,30 48,30 50,26 52,24 56,26 59,22.5 55,17 52,16 43,13 39,21 35,28 34.8,31 36,36 30,36.5 27,37 26,40.5 23,40 24,37.5 21.5,36.5 20,40 19,42 13.5,45.5 12.3,44 16,41.8 18.5,40.2 16,38 15.6,40 12,41.7 10,44 8.5,44.3 7,43.6 3.2,43.3 3,42 0.5,40.5 -0.5,38.5 -2,36.8 -5.5,36|-17,21 -17,14.7 -13,9 -8,4.5 -4,5.2 1,6 5,6 9,4 9,-1 12,-5 13.5,-12 12,-17 14.5,-23 18,-31 20,-35 26,-34 32,-28.5 35,-24 35,-20 40,-15 40.5,-10.5 39,-5 42,-0.5 51,11.8 43,12 39,16 37,21.5 34,27 32.5,30 29,31 20,32 15,32.5 11,33.5 10,37 0,35.7 -6,35.8 -9.5,32 -13,27.5|-166,68.5 -156,71.3 -141,69.7 -128,70 -115,68 -95,68 -82,68.5 -88,64 -94,59 -93,57 -85,55.5 -82,52.5 -79,51.5 -78,56 -77,60 -72,62 -65,60 -62,57 -56,52 -60,50 -66,50 -64,47 -60,46 -66,44 -70,43 -70.5,41.8 -74,40.5 -76,37 -76,35 -81,31 -80,26 -82.7,29 -85,29.7 -89,30.2 -90,29 -94,29.5 -97.5,26.5 -97.5,22 -96,19 -94.5,18 -91,19 -90.5,21 -87,21.5 -88,16 -84,15.5 -83,10 -79.5,9.5 -77.5,8 -80,7.3 -83,8.2 -86,11 -88,13 -92,14.5 -96,15.7 -101,17.5 -105.5,20 -105.5,23 -109.5,25.5 -112.5,29 -115,31 -117,32.5 -120.5,34.5 -122.5,37.5 -124,40.5 -124,46 -124.7,48.4 -127,50.5 -130,54.5 -134,58 -140,60 -146,61 -152,59 -158,56 -163,55 -158,58.5 -162,60 -165,62 -161,64.5 -168,65.5|-77.5,8 -72,12 -67,10.7 -62,10.5 -57,6 -52,5 -50,0 -44,-2.5 -37,-5 -35,-8 -39,-14 -39,-18 -41,-22 -45,-23.5 -48.5,-26 -49,-29 -53,-34 -58,-34.5 -57,-38 -62,-39 -65,-41 -64,-45 -67.5,-46.5 -69,-51 -68.5,-53 -72,-53.5 -75,-50 -74,-44 -73.5,-37 -71.5,-30 -70.5,-18 -76,-14 -81,-5.5 -80,-1 -79,2|114,-22 114,-26 115,-34 118,-35 124,-33.5 131,-31.5 135,-34.8 138,-35 140,-38 145,-38.8 150,-37.5 153,-31 153,-25 146,-19 145.5,-15 143.5,-11 141.5,-17 139,-17 136,-12 131,-11.5 129,-15 125,-14.5 122,-17|-73,78 -60,82 -30,83.5 -18,80 -20,75 -22,70 -30,68 -40,65 -43,60 -50,62 -53,67 -56,72 -67,76|131,31 131.5,33.5 135,34 139.9,35 141,38 142,40 141.2,41.4 140,40 139.7,38 137,37 135.5,35.7 132,35.5 130.9,34|140,42 141.5,45.4 145.5,43.3 143,42|-5.5,50 1.5,51 1.7,52.8 -0.2,54 -2,56 -2,57.6 -4,58.6 -6,56.5 -5,55 -3,54.5 -3.2,53.3 -4.7,52.5 -5.3,51.7 -3.5,51.4|-10,52 -6,52.2 -6,54 -8,55.3 -10,54|120.5,18.5 122.2,18.4 122,16 121.6,14 124,12.8 122,13.5 120.5,14.2 120,16|122,7 124,8.8 126.5,9 126.2,6.2 125.4,5.6 123.5,7.5|109,1.5 111,2 115,5 118,6 119,5 117.5,1 116.5,-3 114.5,-4 110.5,-3 109,-1|95,5.5 98,4 104,-1 106,-3 105,-5.8 101,-3 98,2|49,-12 50.5,-15.5 47,-25 44,-24 43.5,-17 47,-14.5|-24,65.5 -14,66 -14,64.5 -22,63.8`.split('|').map(p=>p.trim().split(' ').map(q=>q.split(',').map(Number)));
const rad=Math.PI/180,vec=(la,lo)=>[Math.cos(la*rad)*Math.sin(lo*rad),Math.sin(la*rad),Math.cos(la*rad)*Math.cos(lo*rad)];
const inP=(x,y,p)=>{let c=0;for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i][1]>y)!=(p[j][1]>y)&&x<(p[j][0]-p[i][0])*(y-p[i][1])/(p[j][1]-p[i][1])+p[i][0])c=!c;return c};
const DOTS=[];for(let la=-58;la<=84;la+=1.7)for(let lo=-180;lo<180;lo+=1.7/Math.max(.3,Math.cos(la*rad)))if(LAND.some(p=>inP(lo,la,p)))DOTS.push(vec(la,lo));
const CITY={mnl:['Manila Bay',14.6,121],hk:['Hong Kong',22.3,114.2],mac:['Macao',22.2,113.5],yok:['Yokohama',35.4,139.6],sf:['San Francisco',37.8,-122.4],us:['Across America',41.9,-87.6],lon:['London',51.5,-.1],bcn:['Barcelona',41.4,2.2],par:['Paris',48.9,2.35],bru:['Brussels',50.85,4.35],mad:['Madrid',40.4,-3.7],bia:['Biarritz',43.5,-1.6],gnt:['Ghent',51.05,3.7],mar:['Marseille',43.3,5.4]};
const CT='mnl hk mac yok yok sf us lon bcn lon par par par par par par par par bru bru bru bru mad bia bia bru bru gnt gnt gnt mar hk'.split(' ');
const ROUTE='mnl hk mac yok sf us lon par bru mad bia bru gnt mar hk'.split(' ');
const gc=$('#gl'),g=gc.getContext('2d'),panel=$('#gp');
let W,H,R,R0,zm=1,zt=1,ox=.5,lo=105,la=22,vl=0,va=0,drag=0,moved=0,hov=null,sel=null,prog=99,fly=null,timer=0,onScr=true,pins=[],px=0,py=0;
const size=()=>{const d=devicePixelRatio||1;W=gc.clientWidth;H=gc.clientHeight;gc.width=W*d;gc.height=H*d;g.setTransform(d,0,0,d,0,0);R0=Math.min(W,H)*.33};
size();addEventListener('resize',size);
new IntersectionObserver(e=>onScr=e[0].isIntersecting).observe(gc);
const rot=p=>{const t=lo*rad,a=la*rad,x=p[0]*Math.cos(t)-p[2]*Math.sin(t),z=p[0]*Math.sin(t)+p[2]*Math.cos(t);return[x,p[1]*Math.cos(a)-z*Math.sin(a),p[1]*Math.sin(a)+z*Math.cos(a)]};
const scr=q=>[W*ox+R*q[0],H/2-R*q[1]];
const CV=Object.fromEntries(Object.entries(CITY).map(([k,v])=>[k,vec(v[1],v[2])]));
function arc(a,b,n=26){const w=Math.acos(Math.min(1,a[0]*b[0]+a[1]*b[1]+a[2]*b[2])),o=[];for(let i=0;i<=n;i++){const t=i/n,s=Math.sin(w),f=s?Math.sin((1-t)*w)/s:1,e=s?Math.sin(t*w)/s:0,l=1+.22*Math.sin(Math.PI*t)*Math.min(1,w);o.push([l*(f*a[0]+e*b[0]),l*(f*a[1]+e*b[1]),l*(f*a[2]+e*b[2])])}return o}
const ARCS=ROUTE.slice(1).map((k,i)=>arc(CV[ROUTE[i]],CV[k]));
function frame(now){requestAnimationFrame(frame);if(!onScr)return;zm+=(zt-zm)*.07;ox+=((sel&&W>768?.36:.5)-ox)*.07;R=R0*zm;
if(fly){const t=Math.min(1,(now-fly.t)/fly.d),e=t<.5?2*t*t:1-Math.pow(2-2*t,2)/2;lo=fly.a+(fly.b-fly.a)*e;la=fly.c+(fly.e-fly.c)*e;if(t>=1){const f=fly;fly=null;f.cb&&f.cb()}}
else if(!drag){lo+=vl;la=Math.max(-65,Math.min(65,la+va));vl*=.94;va*=.94;if(!sel&&!timer)lo+=.1}
g.clearRect(0,0,W,H);const cx=W*ox,cy=H/2;
const GO=Math.max(R*1.02,Math.min(R*1.3,cx,W-cx,cy,H-cy));let gr=g.createRadialGradient(cx,cy,R*.95,cx,cy,GO);gr.addColorStop(0,'rgba(90,160,255,.35)');gr.addColorStop(1,'rgba(90,160,255,0)');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,GO,0,7);g.fill();
gr=g.createRadialGradient(cx-R*.35,cy-R*.4,R*.1,cx,cy,R);gr.addColorStop(0,'#2d5d8f');gr.addColorStop(1,'#0a1a30');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,R,0,7);g.fill();
g.fillStyle='rgba(245,211,122,.78)';
for(const p of DOTS){const q=rot(p);if(q[2]>.02)g.fillRect(cx+R*q[0]-1,cy-R*q[1]-1,2,2)}
g.lineWidth=1.8;
ARCS.forEach((a,i)=>{g.strokeStyle=i<prog?'rgba(255,120,150,.95)':'rgba(255,255,255,.2)';g.beginPath();let on=0;for(const p of a){const q=rot(p);if(q[2]<.03){on=0;continue}const[x,y]=scr(q);on?g.lineTo(x,y):g.moveTo(x,y);on=1}g.stroke()});
pins=[];const seen=ROUTE.slice(0,Math.min(prog+1,ROUTE.length)),tt=now/400;
for(const k in CITY){const q=rot(CV[k]);if(q[2]<.05)continue;const[x,y]=scr(q),h=hov===k||sel===k,live=prog>90||seen.includes(k)||k==='bcn';pins.push([k,x,y]);
g.globalAlpha=live?1:.3;g.fillStyle='rgba(245,211,122,.25)';g.beginPath();g.arc(x,y,9+4*Math.sin(tt+x),0,7);g.fill();
g.fillStyle=h?'#fff':'#f5d37a';g.beginPath();g.arc(x,y,h?6:4.2,0,7);g.fill();
if(h){g.font='600 13px Poppins,sans-serif';g.fillStyle='#fff';g.textAlign=x>W*.7?'right':'left';g.fillText(CITY[k][0],x+(x>W*.7?-12:12),y+4)}}
g.globalAlpha=1}
requestAnimationFrame(frame);
const hit=(x,y)=>{let b=null,d=18;for(const[k,sx,sy]of pins){const e=Math.hypot(sx-x,sy-y);if(e<d){d=e;b=k}}return b};
const pos=e=>{const r=gc.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
gc.onpointerdown=e=>{[px,py]=pos(e);drag=1;moved=0;fly=null;stopPlay();gc.setPointerCapture(e.pointerId)};
gc.onpointermove=e=>{const[x,y]=pos(e);if(drag){const dx=x-px,dy=y-py;lo-=dx*.35;la=Math.max(-65,Math.min(65,la+dy*.35));vl=-dx*.1;va=dy*.1;moved+=Math.abs(dx)+Math.abs(dy)}else{hov=hit(x,y);gc.style.cursor=hov?'pointer':''}px=x;py=y};
gc.onpointerup=e=>{drag=0;if(moved<6){const k=hit(...pos(e));k?pick(k):(setSel(null),panel.classList.remove('on'))}};
function flyTo(k,cb){let d=CITY[k][2]-lo;d=((d+540)%360)-180;fly={t:performance.now(),d:1400,a:lo,b:lo+d,c:la,e:Math.max(-40,Math.min(50,CITY[k][1]*.8)),cb}}
const setSel=k=>{sel=k;zt=k?1.45:1};
function pick(k){setSel(k);flyTo(k);show(k)}
function show(k){const ks=CT.map((c,i)=>c===k?i:-1).filter(i=>i>=0);
panel.innerHTML=`<b>${CITY[k][0]}</b><small>${ks.length} EVENT${ks.length>1?'S':''} · tap one to see photos</small>`+ks.map(i=>`<button data-k="${i}"><span>${E[i][1]==E[i][0]?E[i][0]:E[i][1]+', '+E[i][0]}</span>${E[i][4]}</button>`).join('');panel.classList.add('on')}
panel.onclick=e=>{const b=e.target.closest('button');if(!b)return;
$$('.ev').forEach(v=>v.classList.remove('hide'));layout();$$('.chips button').forEach(x=>x.classList.toggle('on',x.dataset.f==='all'));
openAt(idx($(`.ev[data-i="${b.dataset.k}"]`)))};
function stopPlay(){clearTimeout(timer);timer=0;prog=99;$('#gplay').textContent='▶ Play the journey'}
$('#gplay').onclick=()=>{if(timer){stopPlay();return}
let i=0;$('#gplay').textContent='■ Stop';
const step=()=>{prog=i;setSel(ROUTE[i]);show(sel);flyTo(sel,()=>{timer=setTimeout(()=>{if(++i<ROUTE.length)step();else{stopPlay();setSel(null)}},1900)})};
timer=1;step()};

/* ===== BOAT SAILS DOWN THE LINE AS YOU SCROLL ===== */
(()=>{const boat=$('#boat'),tlEl=$('#tl');if(!boat||!tlEl)return;
let ty=0,cy=0,run=0,last=scrollY,mvT;
const calc=()=>{const top=tlEl.getBoundingClientRect().top,ch=($('#chips')||{}).offsetHeight||60;
ty=Math.max(ch+70,Math.min(tlEl.offsetHeight-130,innerHeight*.6-top))};
const step=()=>{cy+=(ty-cy)*.2;boat.style.top=cy+'px';if(Math.abs(ty-cy)>.4)requestAnimationFrame(step);else run=0};
const onS=()=>{calc();const d=scrollY-last;if(Math.abs(d)>1){boat.classList.toggle('dn',d>0);last=scrollY}
boat.classList.add('mv');clearTimeout(mvT);mvT=setTimeout(()=>boat.classList.remove('mv'),260);
if(!run){run=1;requestAnimationFrame(step)}};
addEventListener('scroll',onS,{passive:true});addEventListener('resize',onS);
calc();cy=ty;boat.style.top=cy+'px';boat.classList.add('dn')})();


/* ===== PRECISE, SMOOTH SCROLL TO FULL-SCREEN SECTIONS ===== */
(()=>{
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;      /* easeInOutCubic */
let raf=0;
const stop=()=>cancelAnimationFrame(raf);
function go(y,d=1100){
  stop();
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){scrollTo({top:y,behavior:'instant'});return}
  const s=scrollY,c=y-s,t0=performance.now();
  (function f(n){
    const p=Math.min((n-t0)/d,1);
    scrollTo({top:s+c*ease(p),behavior:'instant'});   /* 'instant' stops CSS smooth-scroll from fighting the animation */
    if(p<1)raf=requestAnimationFrame(f);
  })(t0);
}
/* let the user interrupt with the wheel, touch or keys */
['wheel','touchstart','keydown'].forEach(ev=>addEventListener(ev,stop,{passive:true}));

/* sections that should land flush at the top of the screen */
const FLUSH=['#top','#globe','#intro','#summary'];
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');
  if(!a||!FLUSH.includes(a.hash))return;
  const t=document.querySelector(a.hash);
  if(!t)return;
  e.preventDefault();
  go(t.getBoundingClientRect().top+scrollY);
});
})();