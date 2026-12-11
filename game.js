(()=>{'use strict';
const K='dv_save',KS='dv_set',app=document.getElementById('app'),W=800,H=450;
const E=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const rd=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const wr=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const def={m:.8,mu:.4,fx:.8,mo:true,fo:true,q:'h'};
let D,LV,S=null,P=Object.assign({},def),run=0,AC;
const s0=rd(KS);if(s0&&typeof s0==='object')for(const k in def)if(typeof s0[k]===typeof def[k])P[k]=typeof def[k]==='number'?Math.min(1,Math.max(0,s0[k])):(k==='q'?(s0[k]==='l'?'l':'h'):s0[k]);
const valid=s=>s&&typeof s==='object'&&s.v===2&&Number.isInteger(s.lv)&&s.lv>=0&&s.lv<30&&[s.inv,s.found,s.done].every(a=>Array.isArray(a))&&s.inv.every(x=>typeof x==='string')&&s.found.every(x=>typeof x==='string')&&s.hints&&typeof s.hints==='object'&&Number.isFinite(s.t);
const ac=()=>{if(!AC)try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}if(AC&&AC.state==='suspended')AC.resume();return AC};
function tone(f,d,ty,v,at){const a=ac();if(!a||!P.fo)return;const t=a.currentTime+(at||0),o=a.createOscillator(),g=a.createGain();o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(Math.max(.0001,v*P.m*P.fx),t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d)}
const fx={clic:()=>tone(520,.08,'square',.05),non:()=>tone(110,.3,'sawtooth',.08),trouve:()=>{tone(880,.2,'sine',.1);tone(1180,.35,'sine',.08,.1)},porte:()=>{tone(70,.7,'sawtooth',.1);tone(55,.9,'square',.06,.2)},niveau:()=>[392,494,587,784].forEach((f,i)=>tone(f,.5,'triangle',.12,i*.16)),meca:()=>tone(180,.12,'square',.06),pas:()=>tone(80+Math.random()*30,.06,'triangle',.05)};
setInterval(()=>{const a=ac();if(!a||!P.mo||a.state!=='running')return;const t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.value=[110,130.8,146.8,164.8,196,220][Math.random()*6|0];g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(Math.max(.0001,.1*P.m*P.mu),t+1.2);g.gain.exponentialRampToValueAtTime(.0001,t+3.5);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+3.6)},2600);
const toast=m=>{const t=E('div','toast',m);document.body.append(t);setTimeout(()=>t.remove(),1800)};
const save=()=>toast(S&&wr(K,S)?'Progression sauvegardée':'Sauvegarde indisponible');
const savP=()=>{if(!wr(KS,P))toast('Paramètres non enregistrés')};
const scr=c=>{run++;window.onresize=null;app.replaceChildren();app.className=(c||'')+(P.q==='l'?' hq-l':'');return app};
const btn=(t,f,c)=>{const b=E('button',c||'btn',t);b.onclick=()=>{fx.clic();f()};return b};
const ask=(m,y)=>{const o=E('div','veil'),b=E('div','box'),r=E('div','row');b.append(E('p',null,m));r.append(btn('Confirmer',()=>{o.remove();y()}),btn('Annuler',()=>o.remove()));b.append(r);o.append(b);app.append(o)};
const fs=()=>{try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}catch(e){}};
/* Génération des 30 niveaux : codes déterministes, indices cohérents */
function mk(){const C=[],slots=[[150,160],[330,140],[520,170],[200,330],[400,330],[600,320],[330,230]];
D.lv.forEach(([nm,ti,intro],i)=>{const g=rng(i*7919+13),r=n=>g()*n|0,pad=n=>String(n).padStart(2,'0');let k='ABCD'[i%4],c,v;
if(i===0)k='0';else if(i===29)k='F';else if(i%5===4)k='E';
if(k==='A'){const d=[r(10),r(10),r(10),r(10)];if(!d.join('')*1)d[0]=1;v={a:d[0],b:d[1],c:d[2],d:d[3]};c=d.join('')}
else if(k==='B'){const p=2+r(4),q=1+r(p-1),a=r(10),b=r(10);v={p,q,r:a,s:b};c=''+(p+q)+(p-q)+a+b}
else if(k==='C'){const o=[0,1,2,3,4,5,6,7,8,9];for(let j=0;j<3;j++){const m=j+r(10-j);[o[j],o[m]]=[o[m],o[j]]}const d=r(10);v={x:o[0],y:o[1],z:o[2],d};c=[o[0],o[1],o[2]].sort((a,b)=>b-a).join('')+d}
else if(k==='D'){const a=1+r(9);v={a,b:2*a,c:4*a};c=pad(8*a)+pad(a)}
else if(k==='E'){c=C[i-3].c.slice(0,2)+C[i-1].c.slice(0,2);v={i:i-2,j:i}}
else if(k==='F'){c=[5,11,17,23].map(x=>C[x].c[0]).join('');v={i:6,j:12,k:18,l:24}}
const th=D.th[ti],o=th[5].map((n,j)=>({n,sh:j,t:D.t[k][j].replace(/\{(\w+)\}/g,(_,m)=>v?v[m]:'')}));
for(let j=slots.length-1;j>0;j--){const m=r(j+1);[slots[j],slots[m]]=[slots[m],slots[j]]}
const all=o.concat([{n:th[6],lk:1}]);all.forEach((a,j)=>{a.x=slots[j][0]+r(30)-15;a.y=slots[j][1]+r(20)-10});
C.push({nm,intro,th,k,c:k==='0'?null:c,o,lk:all[3],i,g:D.g[i%3]})});LV=C}
function tex(L){const c=E('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),g=rng(L.i*31+5),[ty,c1,c2,wc]=L.th;x.fillStyle=c1;x.fillRect(0,0,W,H);
const h=ty==='p'?30:ty==='s'?44:56,w0=ty==='p'?150:ty==='s'?64:56;
for(let y=70,r=0;y<H;y+=h,r++){const o=ty==='s'||ty==='p'?g()*w0|0:0;for(let xx=-o;xx<W;xx+=w0){const a=ty==='k'||ty==='d'?((xx/w0+r)&1):g()<.5;x.fillStyle=a?c1:c2;x.fillRect(xx,y,w0,h);x.fillStyle=g()<.5?'rgba(255,255,255,'+(.02+g()*.05)+')':'rgba(0,0,0,'+(.03+g()*.07)+')';x.fillRect(xx,y,w0,h);x.strokeStyle='#0008';x.strokeRect(xx+.5,y+.5,w0,h)}}
for(let j=0;j<2600;j++){x.fillStyle=g()<.5?'rgba(0,0,0,.14)':'rgba(255,255,255,.05)';x.fillRect(g()*W,70+g()*380,1+g()*2,1+g()*2)}
x.fillStyle=wc;x.fillRect(0,0,W,70);for(let y=0;y<70;y+=14)for(let xx=(y/14%2)*20-20;xx<W;xx+=40){x.fillStyle='rgba(255,255,255,'+g()*.07+')';x.fillRect(xx+1,y+1,38,12)}
const gr=x.createLinearGradient(0,70,0,115);gr.addColorStop(0,'rgba(0,0,0,.6)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,70,W,45);x.fillStyle='#0009';x.fillRect(0,68,W,3);return c}
const sz=o=>o.lk?[72,44]:[[66,40],[48,64],[54,54]][o.sh];
function menu(){const sv=rd(K),has=valid(sv);S=null;scr('menu');app.append(E('h1','title','Le Dernier Verrou'),E('p','sub','Une porte. Trente pièces. Un seul secret.'));
const m=E('nav','mn'),r=btn('Reprendre',()=>{S=sv;play()});r.disabled=!has;
m.append(btn('Nouvelle partie',()=>has?ask('Une progression existe déjà. La supprimer pour recommencer ?',newG):newG()),r,btn('Paramètres',sett),btn('Réinitialiser',reset),btn('Plein écran',fs));app.append(m)}
function newG(){S={v:2,lv:0,done:[],inv:[],found:[],hints:{},t:0};play()}
function reset(){scr('menu');app.append(E('h1','title','Réinitialiser'));const m=E('nav','mn');
m.append(btn('Effacer la progression',()=>ask('Supprimer définitivement la progression ?',()=>{try{localStorage.removeItem(K)}catch(e){}toast('Progression effacée')})),btn('Paramètres par défaut',()=>ask('Rétablir tous les paramètres ?',()=>{P=Object.assign({},def);savP();toast('Paramètres rétablis')})),btn('Retour',menu));app.append(m)}
function sett(){scr('menu');app.append(E('h1','title','Paramètres'),E('p','sub',''));const g=E('div','set'),row=(l,el)=>g.append(E('label',null,l),el);
const sl=k=>{const i=E('input');i.type='range';i.min=0;i.max=1;i.step=.05;i.value=P[k];i.oninput=()=>{P[k]=+i.value;savP()};i.onchange=fx.clic;return i};
const ck=k=>{const i=E('input');i.type='checkbox';i.checked=P[k];i.onchange=()=>{P[k]=i.checked;savP();fx.clic()};return i};
row('Volume général',sl('m'));row('Volume musique',sl('mu'));row('Volume effets',sl('fx'));row('Musique',ck('mo'));row('Effets sonores',ck('fo'));
const q=E('select');[['h','Haute'],['l','Légère']].forEach(([v,t])=>{const o=E('option',null,t);o.value=v;q.append(o)});q.value=P.q;q.onchange=()=>{P.q=q.value;savP()};row('Qualité graphique',q);
app.append(g,btn('Valeurs par défaut',()=>{P=Object.assign({},def);savP();sett()}),btn('Retour',menu))}
function play(){const L=LV[S.lv],n=S.lv;scr('game');save();
const hd=E('header'),tm=E('span'),wrap=E('div','wrap'),cv=E('canvas'),inv=E('div','inv'),cx=cv.getContext('2d'),T=tex(L),id=run;wrap.append(cv);
const say=t=>{wrap.querySelector('.say')?.remove();const d=E('div','say',t);d.onclick=()=>d.remove();wrap.append(d)};
const ri=()=>{inv.replaceChildren(E('b',null,'Carnet'));S.inv.forEach(x=>inv.append(E('b',null,x)))};ri();
const kn='k'+n,hasK=()=>S.found.includes(kn),obs=L.o.concat([L.lk]),door={door:1,x:770,y:225,n:'Porte'};
hd.append(E('span',null,'Niveau '+(n+1)+' sur 30 — '+L.nm),tm,btn('Aide',()=>{const h=S.hints[n]||0,a=D.h[L.k];say(h<a.length?'Indice : '+a[h]:'Indice : le code est '+(L.c||'inutile ici')+'.');S.hints[n]=Math.min(h+1,a.length+1);save()},'btn sm'),btn('Menu',menu,'btn sm'));app.append(hd,wrap,inv);
let sc=1;const fit=()=>{const w=wrap.clientWidth,h=wrap.clientHeight,d=window.devicePixelRatio||1;sc=Math.min(w/W,h/H);cv.style.width=W*sc+'px';cv.style.height=H*sc+'px';cv.width=Math.round(W*sc*d);cv.height=Math.round(H*sc*d);cx.setTransform(sc*d,0,0,sc*d,0,0)};fit();window.onresize=fit;
let px=70,py=250,dir=1,wt=0,tgt=null,near=null,sp=0,last=performance.now(),lt=-1;const keys={};
const blocked=(x,y)=>x<26||x>736||y<86||y>430||obs.some(o=>{const[w,h]=sz(o);return Math.abs(x-o.x)<w/2+10&&Math.abs(y-o.y)<h/2+8});
const finish=txt=>{S.found.push(kn);S.inv=S.inv.filter(x=>x.indexOf('Clé')!==0);S.inv.push('Clé du niveau '+(n+1));fx.trouve();save();ri();say(txt)};
const lock=()=>{if(hasK()){say('Déjà ouvert.');return}if(!L.c){finish('Le coffre n\'est pas fermé : une clé de laiton repose au fond.');return}
const v=E('div','veil'),b=E('div','box'),d=[0,0,0,0],r=E('div'),rw=E('div','row');b.append(E('p',null,L.lk.n));
d.forEach((_,i)=>{const k=E('button','dg','0');k.onclick=()=>{d[i]=(d[i]+1)%10;k.textContent=d[i];fx.meca()};r.append(k)});
rw.append(btn('Essayer',()=>{if(d.join('')===L.c){v.remove();finish(L.g)}else{fx.non();b.animate([{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'none'}],200)}}),btn('Fermer',()=>v.remove()));b.append(r,rw);v.append(b);wrap.append(v)};
const open=()=>{if(!hasK()){fx.non();say('La porte est verrouillée. Il manque une clé.');return}fx.porte();app.classList.add('fade');
setTimeout(()=>{S.done.push(n);S.inv=S.inv.filter(x=>x.indexOf('Clé')!==0);if(L.c)S.inv.push('Niv. '+(n+1)+' : '+L.c);if(n===29){wr(K,S);return fin()}S.lv=n+1;fx.niveau();play()},900)};
const act=o=>{tgt=null;if(o.door)return open();if(o.lk)return lock();fx.meca();say(o.n+' — '+o.t);const i=n+'-'+o.sh;if(!S.found.includes(i)){S.found.push(i);save()}};
const nearest=()=>{let b=null,bd=88;for(const o of obs.concat([door])){const d=Math.hypot(o.x-px,o.y-py);if(d<(o.door?60:bd)&&(!b||d<bd)){b=o;bd=d}}return b};
addEventListener('keydown',function kd(e){if(id!==run){removeEventListener('keydown',kd);return}const k=e.key.toLowerCase();if(' e enter'.split(' ').includes(k)||k===' '){e.preventDefault();if(near&&!wrap.querySelector('.veil'))act(near);return}keys[k]=1;if(k.startsWith('arrow'))e.preventDefault()});
addEventListener('keyup',function ku(e){if(id!==run){removeEventListener('keyup',ku);return}keys[e.key.toLowerCase()]=0});
cv.onpointerdown=e=>{ac();const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/sc,y=(e.clientY-r.top)/sc;let o=x>715&&Math.abs(y-225)<75?door:obs.find(o=>{const[w,h]=sz(o);return Math.abs(x-o.x)<w/2+14&&Math.abs(y-o.y)<h/2+14});tgt=o?{x:o.door?735:o.x,y:o.door?225:o.y+sz(o)[1]/2+16,o}:{x:Math.min(736,Math.max(26,x)),y:Math.min(430,Math.max(86,y))}};
const dk=()=>0;
function draw(t){cx.drawImage(T,0,0,W,H);
cx.fillStyle='#2b1d10';cx.fillRect(758,168,42,116);cx.fillStyle='#0d0805';cx.fillRect(764,176,36,106);cx.fillStyle=hasK()?'#c9a45a':'#6b5a3a';cx.beginPath();cx.arc(770,228,4,0,7);cx.fill();
const it=obs.map(o=>({y:o.y,f:()=>obj(o,t)}));it.push({y:py,f:()=>hero()});it.sort((a,b)=>a.y-b.y).forEach(a=>a.f());
if(near){cx.font='15px Georgia';cx.textAlign='center';cx.fillStyle='#f2dfae';cx.fillText(near.n+'  [E]',near.door?700:near.x,near.door?200:near.y-sz(near)[1]/2-14)}
const d=L.th[4];if(P.q==='l'){cx.fillStyle='rgba(0,0,0,'+d*.6+')';cx.fillRect(0,0,W,H)}else{const a=d*(1+.05*Math.sin(t/180)),g=cx.createRadialGradient(px,py-12,50,px,py-12,300);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,'+Math.min(.95,a)+')');cx.fillStyle=g;cx.fillRect(0,0,W,H)}}
const sz2=o=>o.door?[0,0]:sz(o);
function obj(o,t){const[w,h]=sz(o),x=o.x,y=o.y;cx.fillStyle='rgba(0,0,0,.35)';cx.beginPath();cx.ellipse(x,y+h/2,w/2+6,8,0,0,7);cx.fill();
if(o.lk){cx.fillStyle='#4a2f18';cx.fillRect(x-w/2,y-h/2,w,h);cx.fillStyle='#6b4a2c';cx.fillRect(x-w/2,y-h/2,w,10);cx.fillStyle='#2a1a0c';cx.fillRect(x-w/2+10,y-h/2,6,h);cx.fillRect(x+w/2-16,y-h/2,6,h);cx.fillStyle=hasK()?'#8a8a6a':'#c9a45a';cx.fillRect(x-5,y-4,10,12)}
else if(o.sh===0){cx.fillStyle='#3b2a1a';cx.fillRect(x-w/2,y-h/2,w,h);cx.fillStyle='#5b4228';cx.fillRect(x-w/2,y-h/2,w,8);cx.fillStyle='rgba(0,0,0,.3)';for(let i=1;i<4;i++)cx.fillRect(x-w/2+i*16,y-h/2+8,2,h-8)}
else if(o.sh===1){cx.fillStyle='#2e2016';cx.fillRect(x-w/2,y-h/2,w,h);for(let r=0;r<3;r++){cx.fillStyle='#4d3822';cx.fillRect(x-w/2+3,y-h/2+6+r*20,w-6,3);for(let b=0;b<5;b++){cx.fillStyle=['#6a2a24','#2a4a3a','#3a3a6a','#7a6a2a'][(b+r)%4];cx.fillRect(x-w/2+5+b*8,y-h/2+10+r*20,6,12)}}}
else{cx.fillStyle='#3a3026';cx.beginPath();cx.ellipse(x,y,w/2,h/2,0,0,7);cx.fill();cx.strokeStyle='#6b5a3a';cx.lineWidth=3;cx.beginPath();cx.ellipse(x,y-6,w/2-4,h/2-8,0,0,7);cx.stroke();cx.fillStyle='#8a7a5a';cx.beginPath();cx.arc(x,y-6,4,0,7);cx.fill()}
if(!(o.lk?hasK():S.found.includes(n+'-'+o.sh))){cx.fillStyle='rgba(230,190,100,'+(.5+.4*Math.sin(t/300))+')';cx.beginPath();cx.arc(x,y-h/2-8,3,0,7);cx.fill()}}
function hero(){const s=Math.sin(wt)*5;cx.save();cx.translate(px,py);cx.scale(dir,1);cx.fillStyle='rgba(0,0,0,.4)';cx.beginPath();cx.ellipse(0,0,12,5,0,0,7);cx.fill();cx.fillStyle='#2a2a30';cx.fillRect(-6,-10,4,10+s*.4);cx.fillRect(2,-10,4,10-s*.4);cx.fillStyle='#7a5a2e';cx.fillRect(-8,-28,16,19);cx.fillStyle='#e0b690';cx.beginPath();cx.arc(0,-34,7,0,7);cx.fill();cx.fillStyle='#2a1a10';cx.beginPath();cx.arc(0,-37,7,3.3,6.1);cx.fill();cx.restore()}
function loop(t){if(id!==run)return;const dt=Math.min(.05,(t-last)/1e3);last=t;const k=keys;let dx=(k.arrowright||k.d?1:0)-(k.arrowleft||k.a||k.q?1:0),dy=(k.arrowdown||k.s?1:0)-(k.arrowup||k.w||k.z?1:0);
if(dx||dy)tgt=null;else if(tgt){const ex=tgt.x-px,ey=tgt.y-py,d=Math.hypot(ex,ey);if(tgt.o&&Math.hypot(tgt.o.x-px,tgt.o.y-py)<(tgt.o.door?70:80)){act(tgt.o)}else if(d<5)tgt=null;else{dx=ex/d;dy=ey/d}}
if(dx||dy){const m=Math.hypot(dx,dy),v=190*dt/m,ox=px,oy=py;if(!blocked(px+dx*v,py))px+=dx*v;if(!blocked(px,py+dy*v))py+=dy*v;if(px===ox&&py===oy)tgt=null;else{if(dx)dir=dx>0?1:-1;wt+=dt*11;sp+=dt;if(sp>.3){sp=0;fx.pas()}}}
near=nearest();const s=S.t;if(s!==lt){lt=s;tm.textContent=Math.floor(s/60)+' min '+String(s%60).padStart(2,'0')+' s'}draw(t);requestAnimationFrame(loop)}
say(L.intro+' Déplacez-vous avec les flèches (ou ZQSD), ou touchez la pièce. E pour examiner.');requestAnimationFrame(loop)}
function fin(){scr('menu end');app.append(E('h1','title','Le dernier verrou'),E('p',null,D.fin),E('p','sub','Temps de jeu : '+Math.floor(S.t/60)+' min '+String(S.t%60).padStart(2,'0')+' s'),btn('Menu principal',menu))}
setInterval(()=>{if(S&&app.classList.contains('game')){S.t++;if(S.t%15===0)wr(K,S)}},1000);
fetch('data.json').then(r=>r.json()).then(d=>{if(!d||!Array.isArray(d.lv)||d.lv.length!==30)throw 0;D=d;mk();menu()}).catch(()=>{scr('menu');app.append(E('p','sub','Impossible de charger data.json. Le jeu doit être servi par un hébergeur web (http ou https), et non ouvert directement depuis le disque.'))});
})();
