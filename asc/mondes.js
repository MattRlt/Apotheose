
'use strict';
(() => {
const M=window.Asc&&window.Asc.mondes||[
 {r:'Humain',n:'La Fosse',a:-10935,x:'−10 935 m',mat:'argile',i:'humain',c:'#E9B992',im:'fosse',feu:1,m:'neige',f:'braise',d:"Un homme d'argile craquelée, enchaîné, à genoux au fond de l'océan, tient une braise dans ses mains. Derrière lui, une main de bronze géante sort de la vase et se tend vers la surface, entre des colonnes brisées, des maillons énormes et des méduses qui luisent.",
  t:"Noir complet, eau entre 1 et 4 °C. Les fers géants sont déjà brisés : quelqu'un est remonté d'ici.",q:"Prométhée façonne les hommes avec de l'eau et de la terre, puis leur donne le feu.",s:['Apollodore','https://cts.perseids.org/read/greekLit/tlg0548/tlg001/perseus-eng2/1.7.1-1.7.3']},
 {r:'Initié',n:'Le Rivage',a:0,x:'0 m',mat:'bronze',i:'initie',c:'#F0C284',im:'port',feu:1,ecl:1,m:'brume',f:'petite',fx:.5401,fy:.608,d:"Un homme de dos, torche levée, sur une terrasse ronde au bord de la mer. Devant lui, un colosse de bronze à moitié sorti de l'eau tient un anneau de feu à bout de bras, et ses yeux allumés l'éclairent. De chaque côté, des statues portent des vasques en feu, et quatre initiés lèvent leur torche.",
  t:"Fin de nuit, mer calme. Il est sorti de l'eau, et le colosse a ouvert les yeux.",q:"À Éleusis, les initiés se purifient dans la mer, puis marchent le soir avec des torches.",s:['Smith','https://penelope.uchicago.edu/Thayer/E/Roman/Texts/secondary/SMIGRA*/Eleusinia.html']},
 {r:'Guerrier',n:'Le Défilé',a:1770,x:'1 770 m',mat:'acier',i:'guerrier',c:'#E4EAEA',im:'phalange',feu:1,ecl:1,m:'fleches',f:'petite',fx:.5427,fy:.5874,d:"Un guerrier de dos, cape rouge au vent et torche levée, au milieu d'une gorge plantée de flèches. De chaque côté, des rangs de soldats derrière leurs boucliers. Au fond, un colosse d'acier aux yeux de braise tient un bouclier rond gravé d'une pyramide.",
  t:"Orage, pluie battante, un passage étroit entre deux falaises. L'armée s'écarte pour le laisser passer.",q:"Aux Thermopyles, les flèches cachent le soleil : alors on combattra à l'ombre.",s:['Hérodote','https://cts.perseids.org/read/greekLit/tlg0016/tlg001/perseus-eng2/7.226.1-7.226.2']},
 {r:'Champion',n:'Le Stade',a:3540,x:'3 540 m',mat:'argent',i:'champion',c:'#F6F2E6',im:'arene',feu:1,ecl:1,m:'petales',f:'petite',fx:.5384,fy:.5942,d:"Un coureur de dos, torche levée, sur un podium de marbre au milieu d'un stade plein. Devant lui, une Victoire ailée en argent, haute comme un temple, lève une couronne de laurier en or. De chaque côté, des hérauts en cape rouge, des miroirs d'argent et des étendards. Des pétales tombent.",
  t:"Plein soleil, poussière dorée, tout un stade debout. L'orage est resté en dessous.",q:"Course aux flambeaux d'Athènes : si ta torche s'éteint, la victoire t'échappe.",s:['Pausanias','https://cts.perseids.org/read/greekLit/tlg0525/tlg001/perseus-eng2/1.30.2-1.31.5']},
 {r:'Héros',n:'Les Champs Élysées',a:5310,x:'5 310 m',mat:'or',i:'heros',c:'#F7D98C',im:'bles',feu:1,ecl:1,m:'graines',f:'petite',fx:.5431,fy:.6029,d:"Un homme de dos, torche levée, avance sur une allée de terre blonde, entre deux haies de héros couronnés de laurier qui lèvent leur glaive au-dessus des blés mûrs et des coquelicots. Au bout, une couronne de laurier en or, haute comme un temple, encadre le soleil. Au travers, un temple au sommet d'un piton de roche, et des cascades.",
  t:"Vent d'ouest, air clair, les blés couchés par les rafales. Les héros sont venus t'accueillir.",q:"Le séjour des héros. Chez Homère, cette plaine est au bout du monde : ni neige, ni tempête, et le vent d'ouest y souffle toujours.",s:['Odyssée, chant 4, sur Theoi','https://www.theoi.com/Kosmos/Elysion.html']},
 {r:'Demi-dieu',n:'La Voûte étoilée',a:7080,x:'7 080 m',mat:'porphyre',i:'demidieu',c:'#F3C3B0',im:'nef',feu:1,ecl:1,m:'givre',f:'petite',fx:.5431,fy:.5995,d:"Un homme de dos, en cape, torche levée, au pied d'un escalier de porphyre couvert de neige. En haut, deux géants de porphyre, les jumeaux Castor et Pollux, croisent leurs lances et portent un anneau d'or. Entre eux, deux brasiers et un volcan au loin. Les constellations sont tracées dans le ciel.",
  t:"Gel, air rare, silence, juste avant l'aube. Les jumeaux gardent l'anneau du ciel.",q:"Castor et Pollux, l'un mortel, l'autre immortel, devenus les Gémeaux.",s:['Theoi','https://theoi.com/Ouranios/Dioskouroi.html']},
 {r:'Titan',n:'Le Cratère',a:8849,x:'8 849 m',mat:'obsidienne',i:'titan',c:'#FF9A4A',im:'cratere',feu:1,ecl:1,m:'cendre',f:'coeur',d:"Au fond d'un cratère, un Titan de basalte, de dos, haut comme les falaises, le cœur en lave et les poings levés. Ses chaînes viennent de casser. Devant lui, une fontaine de lave, une colonne de cendre et la foudre.",
  t:"Fournaise, cendre, foudre. Les fers brisés de la Fosse étaient les siens. Ici, il rompt les derniers.",q:"Chez Hésiode, les Titans vaincus sont enchaînés au fond du Tartare. Chez Pindare, Zeus finit par les libérer.",s:['Hésiode et Pindare','https://www.theoi.com/Titan/Titanes.html']},
 {r:'Dieu',n:"L'Olympe",a:8849,x:'au-dessus de la carte',mat:'lumiere',i:'dieu',c:'#FFF0C4',im:'assemblee',feu:1,ecl:1,m:'or',f:'clarte',fx:.5633,fy:.6667,d:"Un homme en cape blanche, torche levée, au milieu d'un grand escalier de marbre qui sort des nuages. De chaque côté, douze dieux immenses, les yeux allumés, tournent la tête vers lui. En haut, Zeus debout devant son trône, la foudre à la main, sous un anneau d'or entouré de rayons.",
  t:"Nuit claire au-dessus des nuages. Tous les dieux t'attendent, debout : le feu qu'on leur avait pris revient chez eux.",q:"Chez Homère, les portes du ciel s'ouvrent d'elles-mêmes, et tous les dieux se lèvent quand Zeus arrive.",s:['Iliade, chants 5 et 1','https://cts.perseids.org/read/greekLit/tlg0012/tlg001/perseus-eng3/5.711-5.792']}
];
const A=window.Asc, FM=!!A.fem, $=s=>A.racine.querySelector(s); let CAMP=A.camp; const ALT=M.map((w,i)=>i===3&&!A.app?Math.round(M[2].a+(CAMP-2)*(w.a-M[2].a)):w.a), sc=$('#sc'), calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
const lerp=(a,b,t)=>a+(b-a)*t, ss=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)}, nf=n=>Math.abs(Math.round(n)).toLocaleString('fr-FR');
const bas={0:'<button class="cta" data-va="camp">Monter jusqu\'à mon camp</button>',
 1:'<button class="cta" data-cine="initie">Voir le passage en Initié</button>', 2:'<button class="cta" data-cine="guerrier">Voir le passage en Guerrier</button>',
 3:'<div class="deux"><button class="cta" data-cine="champion">Voir le passage en Champion</button><button class="cta creux" data-court="10">Un palier :<br>Champion II</button></div><button class="cta creux" id="bv" aria-pressed="false">Voir ce monde avec le voile</button>',
 4:'<button class="cta" data-cine="heros">Voir le passage en Héros</button>', 5:'<button class="cta" data-cine="demidieu">Voir le passage en Demi-dieu</button>', 6:'<button class="cta" data-cine="titan">Voir le passage en Titan</button>',
 7:'<button class="cta" data-cine="dieu">Voir le dernier passage, de Titan à Dieu</button>'};
if(A.app)bas[3]='<button class="cta" data-cine="champion">Voir le passage en Champion</button>'; if(A.bas)Object.assign(bas,A.bas);
sc.innerHTML=M.map((w,i)=>`<section class="mo" data-i="${i}" aria-labelledby="h${i}"><div class="im${w.im?'':' flou'}" role="img" aria-label="${w.d}">
<img src="${A.base}a/${w.im||w.fl}.webp" alt=""${i||A.app?' loading="lazy"':''} decoding="async">${w.feu?`<img class="l feu" src="${A.base}a/${w.im}-feu.webp" alt=""${i||A.app?' loading="lazy"':''} decoding="async">`:''}${w.ecl?`<img class="l ecl" src="${A.base}a/${w.im}-ecl.webp" alt="" loading="lazy" decoding="async">`:''}
${i>2&&!A.app?`<div class="vo ${i===3?'v9':'v'}"></div>`:''}${w.im?'':'<p class="ebauche">Ébauche, pas encore dessiné</p>'}${i===3&&!A.app?'<p class="camp"><b>Ton camp</b>Guerrier III, 90 %<br>Encore 19 pompes</p>':''}</div>
<div class="st" style="--t:url(${new URL(A.base+'a/b-'+w.mat+'.webp',document.baseURI)});--c:${w.c}${FM?`;--g:url(${new URL('f/d/guir-'+i+'.webp',document.baseURI)})`:''}"><div class="tt"><img class="ins" src="${A.rond(w.i)}" alt="" width="78" height="78"><div><h2 id="h${i}">${w.r}</h2><p class="nom">${w.n}, ${w.x}</p></div></div>
<p class="cl">${w.t}</p><p class="ref">${w.q} <a href="${w.s[1]}" target="_blank" rel="noopener">${w.s[0]}</a></p>${bas[i]||''}</div></section>`).reverse().join('');
const sec=[...sc.children].reverse(), feux=sec.map(e=>e.querySelector('.feu')), ecls=sec.map(e=>e.querySelector('.ecl')), rail=$('#rail');
rail.innerHTML='<i></i>'+M.map((w,i)=>`<button data-va="${i}" aria-label="${w.r}, ${w.n}" style="top:${(7-i)*12.5}%"></button>`).join('')+'<span class="ici"></span>'; const pts=[...rail.querySelectorAll('button')];
let W=0,H=0,S=[],FY=[],FX=[],p=0,y0=0;
function mesure(){
  W=sc.clientWidth;H=sc.clientHeight;
  S=sec.map(e=>Math.max(0,e.offsetTop+e.offsetHeight-H)); FY=sec.map((e,i)=>e.offsetTop+(M[i].fy||(M[i].im?.739:.70))*e.firstElementChild.offsetHeight); FX=M.map(w=>((w.fx||.5)-.5)*W);
  const d=Math.min(devicePixelRatio||1,1.5); met.width=W*d;met.height=H*d;mx.setTransform(d,0,0,d,0,0); const f=Math.min(devicePixelRatio||1,2); fl.width=260*f;fl.height=340*f;fx.setTransform(f,0,0,f,0,0);
}
const pos=s=>{if(s>=S[0])return 0;for(let i=0;i<7;i++)if(s>=S[i+1])return i+(S[i]-s)/(S[i]-S[i+1]);return 7+Math.min(.3,(S[7]-s)/H)};
const va=q=>{const i=Math.min(6,Math.floor(q));return lerp(S[i],S[i+1],q-i)};
function lit(){
  const s=sc.scrollTop; p=pos(s); const i=Math.min(6,Math.floor(p)),f=Math.min(1,p-i),alt=lerp(ALT[i],ALT[i+1],f),hc=p>6.5,ec=Math.abs(p-Math.min(7,Math.round(p)));
  const n=Math.round(Math.min(7,p)), pres=ec<.02&&!hc; $('#m').textContent=hc?'Hors carte':pres&&A.app?M[n].x:(alt<-.5?'−':'')+nf(alt)+' m'; const g=alt+10935, k=Math.floor(CAMP+.002); $('#g').textContent=A.app?(n<k?'Franchi':n===k?'Ton rang':'Devant toi'):nf(g)+(g<1.5?' m gravi':' m gravis'); pts.forEach((b,k)=>b.classList.toggle('on',k===n)); rail.style.opacity=(1-.85*ss(.10,.32,ec)).toFixed(2);
  if(ouvert)Son.place(Math.min(7,p),1,calme?.6:.25);
  const fy=lerp(FY[i],FY[i+1],ss(.30,.70,f))-s; vy=vy*.7+(fy-y0)*.3; y0=fy; fl.style.transform=`translate3d(${sc.getBoundingClientRect().left+W/2-130+lerp(FX[i],FX[i+1],ss(.30,.70,f))}px,${fy-236}px,0)`;
}
const fl=$('#fl'),fx=fl.getContext('2d'); fl.width=520; fl.height=680; fx.scale(2,2);
const PL=new Image(); PL.src=A.base+'a/flamme.webp';
function flambe(g,x,y,k,t,h,c,al){ if(!PL.complete||!PL.naturalWidth||h<.04)return false; const f=t*25%32,a=Math.floor(f),u=f-a,sx=.80*.412*h*k,sy=1.16*.412*h*k; g.save(); g.globalCompositeOperation=FM?'source-over':'lighter'; g.translate(x,y+.8*k); g.transform(1,0,c,1,0,0); (FM?[[a,1]]:[[a,1-u],[(a+1)%32,u]]).forEach(([j,w])=>{ g.globalAlpha=Math.min(1,w*al); g.drawImage(PL,(j%8)*128,(j>>3)*216,128,216,-64*sx,-198*sy,128*sx,216*sy); }); g.restore(); return true; }
const met=$('#met'),mx=met.getContext('2d'); let vy=0;
const F={braise:{n:16,v:13,t:7,w:3,h:46,a:.42,e:3,l:1.5,s:0,c:0},torche:{n:58,v:86,t:15,w:0,h:70,a:.38,e:5,l:.62,s:1.06,c:.05},vent:{n:70,v:62,t:12.5,w:-235,h:74,a:.36,e:12,l:.56,s:1,c:.44},course:{n:62,v:92,t:14,w:-95,h:52,a:.22,e:6,l:.58,s:1,c:.30},coeur:{n:5,v:30,t:8,w:0,h:72,a:.30,e:26,l:1.1,s:0,c:0},petite:{n:0,v:16,t:3,w:-8,h:34,a:.32,e:3,l:.6,s:.16,c:.08},clarte:{n:0,v:16,t:3,w:0,h:34,a:.30,e:3,l:.6,s:.16,c:.12},papillon:{n:0,v:16,t:3,w:-6,h:30,a:.30,e:2,l:.6,s:1.05,c:0},ailes:{n:0,v:16,t:3,w:0,h:34,a:.30,e:3,l:.6,s:0,c:0}};
const halo=(...c)=>{const k=document.createElement('canvas');k.width=k.height=64;const g=k.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);c.forEach(([o,q])=>r.addColorStop(o,q));g.fillStyle=r;g.fillRect(0,0,64,64);return k};
const V1=halo([0,'rgba(255,246,214,1)'],[.35,'rgba(255,214,120,.75)'],[1,'rgba(255,160,40,0)']),V2=halo([0,'rgba(255,176,64,.9)'],[.45,'rgba(255,112,24,.5)'],[1,'rgba(220,60,8,0)']),V3=halo([0,'rgba(226,74,14,.6)'],[.5,'rgba(170,40,8,.28)'],[1,'rgba(120,20,4,0)']),V4=FM?halo([0,'rgba(255,255,255,.95)'],[.35,'rgba(255,236,240,.55)'],[1,'rgba(255,220,232,0)']):halo([0,'rgba(255,170,74,.9)'],[.3,'rgba(255,128,40,.35)'],[1,'rgba(255,100,20,0)']),V5=halo([0,'rgba(255,248,226,.9)'],[.5,'rgba(255,240,206,.25)'],[1,'rgba(255,230,180,0)']);
let P=[],dus=0,due=0;
function flamme(t,dt){
  const i=Math.min(6,Math.floor(p)),f=ss(.3,.7,Math.min(1,p-i)),A=F[M[i].f],B=F[M[i+1].f],q={};for(const k in A)q[k]=lerp(A[k],B[k],f); const k=W/412,vol=Math.min(1,4*f*(1-f)); 
  fx.clearRect(0,0,260,340); fx.globalCompositeOperation='lighter'; const x0=130,yb=236, bat=M[Math.round(p)>7?7:Math.round(p)].f==='coeur'?coeur(t):0, fli=.86+.14*Math.sin(t*9.1)*Math.sin(t*5.3+1)+.25*bat, R=q.h*k*(1+.10*Math.sin(t*3.1)+.22*bat);
  fx.globalAlpha=Math.min(1,q.a*fli); fx.drawImage(V4,x0-R,yb-12*k-R,2*R,2*R); const et=ss(6.55,6.95,p); if(et>0){const r=(6+1.2*Math.sin(t*1.7))*k;fx.globalAlpha=et;fx.drawImage(V5,x0-r,yb-12*k-r,2*r,2*r);fx.globalAlpha=et*.5;fx.drawImage(V5,x0-r*3.4,yb-12*k-1.6*k,r*6.8,3.2*k);fx.drawImage(V5,x0-1.6*k,yb-12*k-r*3.4,3.2*k,r*6.8)}
  const vraie=flambe(fx,x0,yb,k,t,q.s*(.95+.09*Math.sin(t*3.1)),q.c+Math.max(-.6,Math.min(.6,vy*.012)),Math.min(1,q.s*1.6)); dus+=(q.n*(vraie?Math.max(0,1-q.s*1.15):1)+vol*40)*dt; while(dus>1&&P.length<150){dus--;P.push({x:x0+(Math.random()-.5)*11*k,y:yb-2*k,u:(Math.random()-.5)*18*k,v:-q.v*k*(.7+.6*Math.random()),s:q.t*k*(.7+.6*Math.random()),l:q.l*(.7+.6*Math.random()),a:0,w:q.w*k,e:0})}
  due+=q.e*dt; while(due>1&&P.length<170){due--;P.push({x:x0+(Math.random()-.5)*26*k,y:yb-(4+22*Math.random())*k,u:(Math.random()-.5)*34*k,v:-(26+q.v*.8*Math.random())*k,s:(1+1.5*Math.random())*k,l:1+1.3*Math.random(),a:0,w:q.w*.5*k,e:1})}
  const tr=Math.max(-900,Math.min(900,vy/Math.max(dt,.008))); 
  P=P.filter(o=>{o.a+=dt;const u=o.a/o.l;if(u>=1)return false;o.u+=o.w*dt+(Math.random()-.5)*150*k*dt;o.x+=o.u*dt;o.y+=o.v*dt-tr*dt*.55;if(o.e){fx.globalAlpha=(1-u)*.95;fx.drawImage(V1,o.x-o.s*2,o.y-o.s*2,o.s*4,o.s*4);return true}
    const s=o.s*(1.05-.72*u)*(u<.12?.5+u*4.2:1);fx.globalAlpha=Math.min(1,u*9)*(1-u)**1.1*.62;fx.drawImage(u<.26?V1:u<.62?V2:V3,o.x-s,o.y-s*1.35,2*s,2.7*s);return true});
  fx.globalAlpha=1; return fli;
}
const coeur=t=>{const u=t%1.25;return Math.exp(-(((u-.10)/.075)**2))+.62*Math.exp(-(((u-.38)/.09)**2))};
const alea=(n,g)=>{let s=g;const r=()=>(s=(s*16807)%2147483647)/2147483647;return Array.from({length:n},()=>[r(),r(),r(),r(),r()])};
const Q={neige:alea(54,11),pluie:alea(96,23),poussiere:alea(46,37),cendre:alea(48,41),braises:alea(34,53),or:alea(34,67),brume:alea(12,71),graines:alea(46,73),givre:alea(62,79),petales:alea(46,83)}, mod=(a,b)=>((a%b)+b)%b;
const T={
 fleurs(t,k,s,w){const C=w.pt; Q.petales.forEach(([a,b,c,d,e],j)=>{const z=.45+.75*c,x=mod(a*(W+60)+26*Math.sin(t*(.6+.7*d)+e*9)-t*7*z,W+60)-30,y=mod(b*(H+60)+t*(22+26*z)-s*.75*z,H+60)-30,f=Math.cos(t*(1.5+2.1*d)+e*20),r=(3.2+3.6*e)*z; mx.save(); mx.globalAlpha=k*(.72+.28*d); mx.translate(x,y); mx.rotate(t*(.4+.8*e)*(j%2?1:-1)+a*6); mx.scale(1,.30+.70*Math.abs(f)); mx.beginPath(); mx.moveTo(0,-r*1.15); mx.bezierCurveTo(r*1.1,-r*.9,r*.9,r*.7,0,r*1.05); mx.bezierCurveTo(-r*.9,r*.7,-r*1.1,-r*.9,0,-r*1.15); mx.fillStyle=C[j%C.length]; mx.fill(); mx.beginPath(); mx.moveTo(0,-r*1.15); mx.bezierCurveTo(-r*1.1,-r*.9,-r*.9,r*.7,0,r*1.05); mx.quadraticCurveTo(-r*.25,0,0,-r*1.15); mx.fillStyle='rgba(150,60,110,.13)'; mx.fill(); mx.restore()})},
 bulles(t,k,s,w){for(const[a,b,c,d,e]of Q.or){const z=.5+.7*c,x=mod(a*W+14*Math.sin(t*(.5+d*.5)+e*9),W),y=mod(b*(H+40)-t*(16+22*z)-s*.6*z,H+40)-20,r=(2.4+5.4*e*e)*z; mx.globalAlpha=k*.34; mx.fillStyle='#FFFFFF'; mx.beginPath(); mx.arc(x,y,r,0,6.2832); mx.fill(); mx.globalAlpha=k*.85; mx.strokeStyle='#FFFFFF'; mx.lineWidth=1.1; mx.stroke(); mx.beginPath(); mx.arc(x-r*.32,y-r*.36,r*.22,0,6.2832); mx.fill()} T.fleurs(t,k*.55,s,w)},
 etoiles(t,k,s,w){const C=w.pt; Q.givre.forEach(([a,b,c,d,e],j)=>{const z=.45+.7*c,x=mod(a*(W+40)-t*5*z,W+40)-20,y=mod(b*(H+40)+t*(7+9*z)-s*.6*z,H+40)-20,l=.5+.5*Math.sin(t*(1.1+1.3*d)+e*30),r=(2.6+5.2*e*e)*z*(.55+.45*l),q=r*.16; mx.globalAlpha=k*(.30+.70*l); mx.fillStyle=C[j%C.length]; mx.beginPath(); mx.moveTo(x,y-r); mx.quadraticCurveTo(x+q,y-q,x+r,y); mx.quadraticCurveTo(x+q,y+q,x,y+r); mx.quadraticCurveTo(x-q,y+q,x-r,y); mx.quadraticCurveTo(x-q,y-q,x,y-r); mx.fill()})},
 pollen(t,k,s,w){for(const[a,b,c,d,e]of Q.graines){const z=.4+.6*c,x=mod(a*(W+40)+t*(12+20*z)+16*Math.sin(t*.6+d*9),W+40)-20,y=mod(b*H-t*(5+9*z)+10*Math.sin(t*1.1+d*12)-s*.6*z,H),r=(1.1+1.9*e)*z; mx.globalAlpha=k*(.45+.5*d)*(.7+.3*Math.sin(t*1.7+d*20)); mx.fillStyle=e<.5?'#FFF6D0':'#FFD257'; mx.beginPath(); mx.arc(x,y,r,0,6.2832); mx.fill()} T.fleurs(t,k*.7,s,w)},
 neige(t,k,s){for(const[a,b,c,d,e]of Q.neige){const z=.35+.65*c,x=mod(a*W+7*Math.sin(t*.5+d*9)+t*3*z,W),y=mod(b*H+t*(7+9*z)-s*.55*z,H);mx.globalAlpha=k*(.10+.42*e)*z;const r=(1.2+2.3*z);mx.drawImage(V5,x-r,y-r,2*r,2*r)}},
 pluie(t,k,s){mx.strokeStyle='#DDE6E4';for(let g=0;g<3;g++){mx.globalAlpha=k*(.10+.09*g);mx.lineWidth=.7+.35*g;mx.beginPath();for(let j=g;j<Q.pluie.length;j+=3){const[a,b,c,d]=Q.pluie[j],z=.55+.45*c,v=980*z,L=(15+22*d)*z,y=mod(b*(H+80)+t*v-s*.7*z,H+80)-40,x=mod(a*(W+H*.34)-(t*v)*.33,W+H*.34)-10;mx.moveTo(x,y);mx.lineTo(x-L*.33,y+L)}mx.stroke()}},
 fleches(t,k,s){
  T.pluie(t,k,s); const y0=sec[2].offsetTop-sc.scrollTop,e=W/1170,n=26,vol=Math.floor(t/7),u=t-vol*7; mx.lineCap='round';
  for(let j=0;j<n;j++){ const F_=TIR[(vol*n+j)%TIR.length],w=u-F_.d; if(w<0||w>F_.D+2.8)continue;
    const m=Math.min(w,F_.D),[ax,ay,bx,by,z]=F_.en(m),X=ax*e,Y=y0+ay*e,x=bx*e,y=y0+by*e,ciel=by<1240,a=k*(w>F_.D?1-ss(1.4,2.8,w-F_.D):ss(0,.25,w)),q=FOC/z*e;
    if(w>F_.D&&w<F_.D+.4){const v=(w-F_.D)/.4,r=q*(.05+.16*v);mx.globalAlpha=k*.34*(1-v);mx.drawImage(V5,X-r,Y-r*.8,2*r,1.3*r)}
    mx.globalAlpha=a*(ciel?.75:.95); mx.strokeStyle=ciel?'#14171A':'#3A3026'; mx.lineWidth=Math.max(.8,q*.013); mx.beginPath(); mx.moveTo(X,Y); mx.lineTo(x,y); mx.stroke();
    if(ciel)continue; const dx=(X-x),dy=(Y-y),L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,f=Math.max(3,L*.2),h=Math.max(.9,q*.021),px=-uy*h,py=ux*h;
    mx.globalAlpha=a*.55; mx.strokeStyle='#9A8566'; mx.lineWidth=Math.max(.35,q*.004); mx.beginPath(); mx.moveTo(X+px*.25,Y+py*.25); mx.lineTo(x+px*.25,y+py*.25); mx.stroke();
    const g=(c,l)=>[x+ux*f*c+px*l,y+uy*f*c+py*l]; mx.globalAlpha=a*.92; mx.fillStyle='#A5A299';
    for(const l of [1,-1]){mx.beginPath();mx.moveTo(...g(.06,.12*l));mx.quadraticCurveTo(...g(.12,1.05*l),...g(.42,1*l));mx.quadraticCurveTo(...g(.86,.9*l),...g(1.05,.10*l));mx.closePath();mx.fill()}
    mx.globalAlpha=a*.7; mx.strokeStyle='#33302B'; mx.lineWidth=Math.max(.3,h*.16); mx.beginPath(); for(const c of [.30,.52,.74])for(const l of [1,-1]){mx.moveTo(...g(c+.10,.12*l));mx.lineTo(...g(c,.95*l))} mx.stroke()} mx.lineCap='butt'; mx.globalAlpha=1},
 petales(t,k,s){T.poussiere(t,k*.7,s); const C=['#A8201C','#B92E22','#EFE6D2','#E9DDC6','#D9A33C','#8E1620']; Q.petales.forEach(([a,b,c,d,e],j)=>{const z=.45+.75*c,x=mod(a*(W+60)+22*Math.sin(t*(.8+d)+e*9)-t*9*z,W+60)-30,y=mod(b*(H+60)+t*(38+46*z)-s*.75*z,H+60)-30,f=Math.cos(t*(2.4+3.4*d)+e*20),r=(2.1+2.5*e)*z; mx.save(); mx.globalAlpha=k*(.55+.4*d); mx.fillStyle=C[j%6]; mx.translate(x,y); mx.rotate(t*(.7+1.4*e)*(j%2?1:-1)+a*6); mx.beginPath(); mx.ellipse(0,0,r,r*(.16+.44*Math.abs(f)),0,0,6.2832); mx.fill(); mx.restore()})},
 poussiere(t,k,s){Q.poussiere.forEach(([a,b,c,d,e],j)=>{const z=.4+.6*c,x=mod(a*(W+80)+t*(9+20*z),W+80)-40,y=mod(b*H+10*Math.sin(t*.35+d*9)-s*.5*z,H),r=j<12?16+26*e:1.4+1.8*e;mx.globalAlpha=k*(j<12?.05+.07*d:.20+.40*d);mx.drawImage(V5,x-r,y-r,2*r,2*r)})},
 cendre(t,k,s){mx.fillStyle='#8D7F76';for(const[a,b,c,d,e]of Q.cendre){const z=.4+.6*c,x=mod(a*W+16*Math.sin(t*.7+d*9)-t*8*z,W),y=mod(b*H+t*(22+30*z)-s*.6*z,H),r=(.8+1.7*e)*z;mx.globalAlpha=k*(.30+.45*d);mx.fillRect(x,y,2*r,1.2*r)}
  for(const[a,b,c,d,e]of Q.braises){const z=.4+.6*c,x=mod(a*W+20*Math.sin(t*.9+d*9)+t*10*z,W),y=mod(b*H-t*(42+80*z)-s*.6*z,H),r=(1.6+2.6*e)*z;mx.globalAlpha=k*(.35+.6*d)*(.6+.4*Math.sin(t*7+d*20));mx.drawImage(V2,x-r,y-r,2*r,2*r)}},
 or(t,k,s){for(const[a,b,c,d,e]of Q.or){const z=.4+.6*c,x=mod(a*W+12*Math.sin(t*.4+d*9),W),y=mod(b*H-t*(6+10*z)-s*.5*z,H),r=(1.4+2.6*e)*z;mx.globalAlpha=k*(.25+.5*d)*(.6+.4*Math.sin(t*1.3+d*20));mx.drawImage(V1,x-r,y-r,2*r,2*r)}},
 brume(t,k,s){for(const[a,b,c,d,e]of Q.brume){const r=70+110*e,x=mod(a*(W+2*r)+t*(3+6*c),W+2*r)-r,y=H*(.56+.26*b)-s;mx.globalAlpha=k*(.05+.06*d);mx.drawImage(V5,x-r*1.6,y-r*.42,3.2*r,.84*r)}},
 graines(t,k,s){for(const[a,b,c,d,e]of Q.graines){const z=.4+.6*c,x=mod(a*(W+40)+t*(34+58*z)+16*Math.sin(t*.6+d*9),W+40)-20,y=mod(b*H+10*Math.sin(t*1.1+d*12)-s*.6*z,H),r=(1.2+2.1*e)*z;mx.globalAlpha=k*(.30+.5*d);mx.drawImage(V1,x-r,y-r,2*r,2*r)}},
 givre(t,k,s){for(const[a,b,c,d,e]of Q.givre){const z=.35+.65*c,x=mod(a*(W+40)-t*(40+74*z),W+40)-20,y=mod(b*H+t*(9+15*z)+6*Math.sin(t*.9+d*9)-s*.6*z,H),r=(1+2*e)*z;mx.globalAlpha=k*(.14+.42*d)*z;mx.drawImage(V5,x-r*1.7,y-r*.8,3.4*r,1.6*r)}}
};
const CF=[0,-15,1.5,.98511,.17193], FOC=2012;
const TIR=(()=>{const G=9.81,r=alea(900,89),pr=(X,Y,Z)=>{const a=Y+CF[1],b=Z-CF[2],z=Math.max(.5,a*CF[3]+b*CF[4]);return [585+FOC*X/z,1170-FOC*(b*CF[3]-a*CF[4])/z,z]},
  devant=(x,y)=>x>420&&x<690&&y>1330&&y<1700,o=[];
  for(let i=0;i+1<r.length&&o.length<130;i+=2){const p=r[i],q=r[i+1],D=1.45+.4*p[0],y1=19.5+15*p[1]**1.1,x1=(q[0]-.5)*.56*(y1-15),z1=0,x0=x1+(p[2]-.5)*5,a0=y1+24+8*p[3],z0=30+7*p[4],vx=(x1-x0)/D,vy=(y1-a0)/D,vz=(z1-z0)/D+.5*G*D;
    const en=m=>{const X=x0+vx*m,Y=a0+vy*m,Z=z0+vz*m-.5*G*m*m,c=vz-G*m,l=.85/Math.hypot(vx,vy,c),A=pr(X,Y,Z),B=pr(X-vx*l,Y-vy*l,Z-c*l);return [A[0],A[1],B[0],B[1],Math.max(.8,(A[2]+B[2])/2)]};
    const [ax]=en(D); let ok=ax>-20&&ax<1190; for(let k=0;ok&&k<=90;k++){const [a,b,c,d]=en(D*(1-(1-k/90)**1.7));if(devant(a,b)||devant(c,d)||devant((a+c)/2,(b+d)/2))ok=false} if(ok)o.push({D,d:.1+.9*q[1]*q[1],en})}
  return o})();
let vif=0,act=0,tl=0,rq=0,proch=0,frap=-9,qui=-1,ouvert=false,nb=0,sacre=0;
function eclair(t,i){const u=t-frap;let o=0;if(qui===i&&u<.95)o=u<.05?u/.05:u<.13?1-(u-.05)/.08*.75:u<.20?.25+(u-.13)/.07*.7:.95*Math.exp(-(u-.20)/.17);if(ecls[i])ecls[i].style.opacity=o.toFixed(3)}
function frappe(t,i){frap=t;qui=i;proch=t+(i===7?7.5:5.5)+4.5*Math.random();
  const g=1+nb++%3; if(i===2)Son.coup('tonnerre'+g,.62,.12+.25*Math.random(),.92+.16*Math.random()); if(i===6)g===1?Son.coup('explosion',.72,.02):Son.coup('tonnerre'+g,.40,.05); if(i===7&&sacre>1)Son.coup('tonnerre'+g,.28,.06,.86); if(i===7&&sacre)sacre++;
  if(i===6){const e=sec[6].firstElementChild;e.classList.remove('tremble');void e.offsetWidth;e.classList.add('tremble')}}
let ici=-1;
function tour(ms){
  const t=ms/1000,dt=Math.min(.05,Math.max(.001,t-tl));tl=t; const repos=ms-act, cible=repos<20000?1:0; vif+=(cible-vif)*Math.min(1,dt*2.2);
  const fli=flamme(t,dt); feux.forEach((e,i)=>{if(!e)return;const d=Math.abs(p-i),o=ss(.62,.16,d);if(d<1.1)e.style.opacity=(o*(i===6?.74+.26*Math.min(1,coeur(t)):i===7?.76+.18*fli+.06*(qui===7?Math.exp(-Math.max(0,t-frap)*.8):0):.84+.16*fli)).toFixed(3)});
  mx.clearRect(0,0,W,H); if(vif>.01){const s=sc.scrollTop;M.forEach((w,i)=>{if(!w.m)return;const k=ss(.85,.25,Math.abs(p-i))*vif;if(k>.01)T[w.m](t,k,s-S[i],w)}); if(FM)sec.forEach((e,i)=>{if(Math.abs(p-i)>1.4)return;const b=e.lastElementChild,y=e.offsetTop+b.offsetTop-s;if(y<H&&y+b.offsetHeight>0)mx.clearRect(0,y+38,W,b.offsetHeight-66)})} mx.globalAlpha=1;
  const n=Math.min(7,Math.round(p)); if(n!==ici){ici=n;proch=t+(n===6?.75:n===7?5:1.5);Son.prepare(n);if(n<7)sacre=0}
  if(FM&&n===7&&!sacre&&Math.abs(p-7)<.15&&cible){sacre=1;Son.coup('divine',.8)} if(!FM&&n===7&&!sacre&&Math.abs(p-7)<.15&&cible){sacre=1;frappe(t,7);proch=t+9;Son.coup('divin',.95);Son.coup('divine',.85)} if(!FM){ if(cible&&(n===2||n===6||n===7)&&Math.abs(p-n)<.3&&t>proch)frappe(t,n); if(ecls[2])eclair(t,2);if(ecls[6])eclair(t,6);if(ecls[7])eclair(t,7); }
  for(const i of FM?[0,1,2,3,4,5,6,7]:[1,3,4,5])if(ecls[i]){const d=Math.abs(p-i);if(d<1.1){const u=(t+i*2.3)%7;ecls[i].style.opacity=(ss(.62,.16,d)*(.18+.10*Math.sin(t*1.1+i)+.46*(u<.6?ss(0,.6,u):Math.exp((.6-u)/1.2)))).toFixed(3)}}
  vy*=.6; rq=(ouvert&&repos<90000&&!document.hidden)?requestAnimationFrame(tour):0;
}
function reveille(){if(!ouvert)return;act=performance.now();if(!rq&&!calme){tl=act/1000;rq=requestAnimationFrame(tour)}}
function fige(){feux.forEach((e,i)=>{if(e)e.style.opacity=ss(.62,.16,Math.abs(p-i))});P=[];for(let k=0;k<40;k++)flamme(10+k/30,1/30)}
let auto=0;
const attend=ms=>new Promise(r=>setTimeout(r,ms));
function glisse(b,ms,id){return new Promise(r=>{const a=sc.scrollTop,t0=performance.now();(function z(){if(auto!==id)return r(false);const u=Math.min(1,(performance.now()-t0)/ms),e=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;sc.scrollTop=a+(b-a)*e;act=performance.now();u<1?requestAnimationFrame(z):r(true)})()})}
async function aller(q){
  const but=q==='camp'?(A.app?Math.min(7,Math.floor(CAMP+.002)):3):+q; if(calme){sc.scrollTop=S[but];return}
  const id=++auto; sc.style.scrollSnapType='none'; reveille(); const de=Math.round(p),mont=but>de; let et=[]; if(mont){if(de<2&&but>2)et.push(2);if(de<6&&but>6)et.push(6)} et.push(but);
  let u=p; for(const e of et){if(!await glisse(S[e],1100+1150*Math.abs(e-u),id))break;u=e;if(e!==but)await attend(e===6?2600:2000)} if(auto===id){auto=0;sc.style.scrollSnapType=''}
}
const stop=()=>{if(auto){auto++;auto=0;sc.style.scrollSnapType=''}};
A.racine.addEventListener('click',e=>{const b=e.target.closest('[data-va]');if(b){aller(b.dataset.va);return} if(e.target.id==='bv'){const o=sc.classList.toggle('voile');e.target.setAttribute('aria-pressed',o);e.target.innerHTML=o?'Enlever<br>le voile':'Voir avec<br>le voile';reveille()}});
['touchstart','wheel'].forEach(n=>sc.addEventListener(n,()=>{stop();reveille()},{passive:true})); sc.addEventListener('pointerdown',e=>{if(!e.target.closest('button'))stop();reveille()},{passive:true});
sc.addEventListener('keydown',e=>{const k={ArrowUp:1,PageUp:1,ArrowDown:-1,PageDown:-1}[e.key];if(k&&e.target===sc){e.preventDefault();aller(Math.max(0,Math.min(7,Math.round(p)+k)))}});
sc.addEventListener('scroll',()=>{lit();reveille();if(calme)fige()},{passive:true}); document.addEventListener('visibilitychange',()=>{if(!document.hidden)reveille()});
const cale=()=>{const q=p;mesure();if(ouvert)repere();if(ouvert){sc.scrollTop=va(Math.min(7,q));lit()}};
addEventListener('resize',cale); (document.fonts&&document.fonts.ready||Promise.resolve()).then(cale);
mesure();
let charges=false;
const amorce=()=>{if(charges)return;charges=true;M.forEach((w,i)=>w.im&&(!A.app||Math.abs(i-CAMP)<=1.2)&&['','-feu','-ecl'].forEach((x,k)=>{if(!k||(k===1&&w.feu)||(k===2&&w.ecl))new Image().src=`${A.base}a/${w.im}${x}.webp`}))};
function ouvre(i){amorce();ouvert=true;ici=-1;sacre=0;p=i;mesure();repere();sc.scrollTop=S[i];lit();sc.classList.add('pret');sc.removeAttribute('inert');if(calme)fige();else reveille();sc.focus({preventScroll:true})}
function ferme(){stop();ouvert=false;sc.classList.remove('pret');sc.setAttribute('inert','')}
function repere(){ if(!A.app)return; const R=Math.min(7,Math.floor(CAMP+.002)),q=R>=7?0:Math.max(0,CAMP-R); let y=R>=7?FY[7]:FY[R]+(FY[R+1]-FY[R])*q, i=R; sc.querySelectorAll('.camp').forEach(e=>e.remove());
  const o=k=>[sec[k].offsetTop,sec[k].firstElementChild.offsetHeight]; if(R<7){const [t0,h0]=o(R),[t1,h1]=o(R+1); if(y<t0+.10*h0){ i=R+1; y=Math.min(y,t1+.93*h1); } else i=R; }
  const [t,h]=o(i), k=Math.min(.93,Math.max(.12,(y-t)/h)), e=document.createElement('p'); e.className='camp'; e.style.top=(k*100).toFixed(1)+'%'; e.innerHTML='<b>Ton camp</b>'; e.append(A.nom+(A.part?', '+A.part:'')); sec[i].firstElementChild.append(e); }
function camp(v){CAMP=v;$('#rail .ici').style.top=((7-v)*12.5+6.25)+'%';const b=sec[0].querySelector('[data-va=camp]');if(b)b.hidden=A.app&&v<1;}
camp(CAMP);
window.Monde={flambe,camp,forme:i=>F[M[i].f],ouvre,ferme,amorce,place:()=>p,noms:M.map(w=>w.r)};
})();
