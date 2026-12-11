(()=>{'use strict';
const K='dv_save',KS='dv_set',app=document.getElementById('app'),W=800,H=450;
const E=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const rd=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const wr=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const def={m:.8,mu:.6,fx:.8,mo:true,fo:true,q:'h'};
let D,LV,S=null,P=Object.assign({},def),run=0,AC;
const s0=rd(KS);if(s0&&typeof s0==='object')for(const k in def)if(typeof s0[k]===typeof def[k])P[k]=typeof def[k]==='number'?Math.min(1,Math.max(0,s0[k])):(k==='q'?(s0[k]==='l'?'l':'h'):s0[k]);
const valid=s=>s&&typeof s==='object'&&s.v===2&&Number.isInteger(s.lv)&&s.lv>=0&&s.lv<30&&[s.inv,s.found,s.done].every(a=>Array.isArray(a))&&s.inv.every(x=>typeof x==='string')&&s.found.every(x=>typeof x==='string')&&s.hints&&typeof s.hints==='object'&&Number.isFinite(s.t);
const ac=()=>{if(!AC)try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}if(AC&&AC.state==='suspended')AC.resume();return AC};
function tone(f,d,ty,v,at){const a=ac();if(!a||!P.fo)return;const t=a.currentTime+(at||0),o=a.createOscillator(),g=a.createGain();o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(Math.max(.0001,v*P.m*P.fx),t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d)}
const fx={clic:()=>tone(520,.08,'square',.05),non:()=>tone(110,.3,'sawtooth',.08),trouve:()=>{tone(880,.2,'sine',.1);tone(1180,.35,'sine',.08,.1)},porte:()=>{tone(70,.7,'sawtooth',.1);tone(55,.9,'square',.06,.2)},niveau:()=>[392,494,587,784].forEach((f,i)=>tone(f,.5,'triangle',.12,i*.16)),meca:()=>tone(180,.12,'square',.06),pas:()=>tone(80+Math.random()*30,.06,'triangle',.05)};
const TR=[{r:196,sc:[0,2,4,7,9],bpm:116,w:'triangle',s:3},{r:220,sc:[0,2,3,5,7,8,10],bpm:98,w:'square',s:7},{r:174.6,sc:[0,2,4,5,7,9,11],bpm:132,w:'sawtooth',s:11},{r:233,sc:[0,3,5,7,10],bpm:104,w:'triangle',s:19},{r:261.6,sc:[0,2,4,7,9],bpm:140,w:'square',s:29},{r:207.7,sc:[0,2,3,5,7,9,10],bpm:90,w:'sine',s:41}];
const mc={i:-1,st:0,nx:0,p:null};
function mn(f,t,d,w,v){const o=AC.createOscillator(),g=AC.createGain();o.type=w;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(Math.max(.0001,v*P.m*P.mu),t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+.02)}
function perc(t,k){const a=AC,g=a.createGain();g.connect(a.destination);if(k){const o=a.createOscillator();o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(40,t+.12);g.gain.setValueAtTime(Math.max(.0001,.3*P.m*P.mu),t);g.gain.exponentialRampToValueAtTime(.0001,t+.15);o.connect(g);o.start(t);o.stop(t+.16)}else{const b=a.createBuffer(1,2205,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<2205;i++)d[i]=Math.random()*2-1;const n=a.createBufferSource(),f=a.createBiquadFilter();f.type='highpass';f.frequency.value=6000;n.buffer=b;g.gain.value=Math.max(.0001,.07*P.m*P.mu);n.connect(f);f.connect(g);n.start(t)}}
function sq(){const a=ac();if(!a||!P.mo||a.state!=='running')return;if(mc.i<0||a.currentTime>mc.nx+1)mc.nx=a.currentTime+.1;
while(mc.nx<a.currentTime+.4){if(mc.i<0){mc.i=Math.random()*TR.length|0;mc.st=0;mc.p=null}const T=TR[mc.i],st=mc.st,sd=60/T.bpm/2,t=mc.nx;
if(!mc.p){const g=rng(T.s*97+mc.i);mc.p=Array.from({length:16},()=>g()<.7?g()*T.sc.length|0:-1)}
const sh=[0,0,2,1][(st>>4)&3],m=mc.p[st&15];
if(m>=0){const d=m+sh,oc=d>=T.sc.length?2:1;mn(T.r*oc*Math.pow(2,T.sc[d%T.sc.length]/12),t,sd*1.6,T.w,.16)}
if(st%4===0){mn(T.r/2*Math.pow(2,T.sc[(sh*2)%T.sc.length]/12),t,sd*3,'sine',.22);perc(t,1)}
if(st%2===1)perc(t,0);
mc.nx+=sd;mc.st++;if(mc.st>=64){let j;do{j=Math.random()*TR.length|0}while(j===mc.i);mc.i=j;mc.st=0;mc.p=null}}}
setInterval(sq,100);
const toast=m=>{const t=E('div','toast',m);document.body.append(t);setTimeout(()=>t.remove(),1800)};
const save=()=>toast(S&&wr(K,S)?'Progression sauvegardée':'Sauvegarde indisponible');
const savP=()=>{if(!wr(KS,P))toast('Paramètres non enregistrés')};
const scr=c=>{run++;window.onresize=null;app.replaceChildren();app.className=(c||'')+(P.q==='l'?' hq-l':'');return app};
const btn=(t,f,c)=>{const b=E('button',c||'btn',t);b.onclick=()=>{fx.clic();f()};return b};
const ask=(m,y)=>{const o=E('div','veil'),b=E('div','box'),r=E('div','row');b.append(E('p',null,m));r.append(btn('Confirmer',()=>{o.remove();y()}),btn('Annuler',()=>o.remove()));b.append(r);o.append(b);app.append(o)};
const goFS=()=>{try{if(!document.fullscreenElement&&document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>{})}catch(e){}};addEventListener('pointerdown',()=>{if(matchMedia('(pointer:coarse)').matches)goFS()},{once:true});
const fs=()=>{try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().then(()=>screen.orientation.lock('landscape')).catch(()=>{})}catch(e){}};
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
function GD(c,x,y,d,w,aim){const k=Math.sin(w)*4;c.save();c.translate(x,y);c.scale(d,1);c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(0,0,14,5,0,0,7);c.fill();c.fillStyle='#111';c.fillRect(-8,-4,6,4+k*.3);c.fillRect(2,-4,6,4-k*.3);c.fillStyle='#2c3a2a';c.beginPath();c.moveTo(-9,-36);c.lineTo(9,-36);c.lineTo(13,-3);c.lineTo(-13,-3);c.fill();c.fillStyle='#6a5a2a';c.fillRect(-10,-22,20,3);c.fillStyle='#d8b48c';c.beginPath();c.arc(0,-42,7,0,7);c.fill();c.fillStyle='#151515';c.fillRect(-10,-49,20,4);c.beginPath();c.arc(0,-49,7,Math.PI,0);c.fill();c.strokeStyle='#4a3220';c.lineWidth=3;c.beginPath();if(aim){c.moveTo(4,-31);c.lineTo(34,-32)}else{c.moveTo(8,-33);c.lineTo(10,-18)}c.stroke();c.restore()}
function H2(c,x,y,d,w,s,up){const k=Math.sin(w)*5;c.save();c.translate(x,y);c.scale(d*s,s);c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(0,0,12,5,0,0,7);c.fill();c.fillStyle='#2a2a30';c.fillRect(-6,-10,4,10+k*.4);c.fillRect(2,-10,4,10-k*.4);c.fillStyle='#7a5a2e';c.fillRect(-8,-28,16,19);c.fillStyle='#6a4c24';if(up){c.fillRect(-12,-44,4,18);c.fillRect(8,-44,4,18)}else{c.fillRect(-11,-27,3,14+k*.3);c.fillRect(8,-27,3,14-k*.3)}c.fillStyle='#e0b690';c.beginPath();c.arc(0,-34,7,0,7);c.fill();c.fillStyle='#2a1a10';c.beginPath();c.arc(0,-37,7,3.3,6.1);c.fill();c.fillRect(2,-35,2,2);c.restore()}
function castle(c,x,s,op){const w=260*s,h=170*s,y=385-h;c.fillStyle='#8a8272';c.fillRect(x,y,w,h);c.fillStyle='rgba(0,0,0,.13)';for(let i=0;i<h;i+=14*s)c.fillRect(x,y+i,w,1);for(let j=0;j<w;j+=26*s)c.fillRect(x+j,y,1,h);
for(const tx of[x-24*s,x+w-24*s]){c.fillStyle='#7a7264';c.fillRect(tx,y-60*s,48*s,h+60*s);c.fillStyle='#6a3a30';c.beginPath();c.moveTo(tx-8*s,y-60*s);c.lineTo(tx+24*s,y-120*s);c.lineTo(tx+56*s,y-60*s);c.fill();c.fillStyle='#1a1410';c.fillRect(tx+18*s,y-20*s,12*s,24*s)}
c.fillStyle='#7a7264';for(let i=0;i<w;i+=22*s)c.fillRect(x+i,y-12*s,13*s,12*s);
const dw=56*s,dh=84*s,dx=x+w/2-dw/2,ar=()=>{c.beginPath();c.moveTo(dx,385);c.lineTo(dx,385-dh+dw/2);c.arc(dx+dw/2,385-dh+dw/2,dw/2,Math.PI,0);c.lineTo(dx+dw,385);c.closePath()};
c.fillStyle='#0d0805';ar();c.fill();const pw=dw*(1-op);if(pw>1){c.save();c.beginPath();c.rect(dx,0,pw,H);c.clip();c.fillStyle='#5b3a1e';ar();c.fill();c.fillStyle='rgba(0,0,0,.3)';for(let i=1;i<4;i++)c.fillRect(dx+i*dw/4,385-dh,2,dh);c.restore()}}
function world(c,t,m){const r=rng(5),g=c.createLinearGradient(0,0,0,300);g.addColorStop(0,m?'#5aa8e6':'#d98a5a');g.addColorStop(1,m?'#d6eef8':'#f6dcae');c.fillStyle=g;c.fillRect(0,0,W,H);
const sx=m?650:130,sy=m?90:130;c.fillStyle=m?'rgba(255,240,170,'+(.4+.2*Math.sin(t*2))+')':'rgba(255,190,110,.55)';c.beginPath();c.arc(sx,sy,m?50:62,0,7);c.fill();c.fillStyle=m?'#fff3b0':'#ffd9a0';c.beginPath();c.arc(sx,sy,m?30:40,0,7);c.fill();
c.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<3;i++){const x=((i*300+t*12)%1000)-100,y=60+i*35;c.beginPath();c.ellipse(x,y,50,14,0,0,7);c.ellipse(x+28,y-8,34,12,0,0,7);c.fill()}
c.fillStyle=m?'#6aa04a':'#5a6a3a';c.beginPath();c.ellipse(200,330,380,90,0,0,7);c.fill();c.fillStyle=m?'#4f8a3a':'#47552e';c.beginPath();c.ellipse(650,340,330,80,0,0,7);c.fill();
c.fillStyle=m?'#5f9c40':'#52662f';c.fillRect(0,335,W,115);for(let i=0;i<200;i++){c.fillStyle=r()<.5?'rgba(0,0,0,.1)':'rgba(255,255,255,.07)';c.fillRect(r()*W,335+r()*115,2,6)}
if(m)for(let i=0;i<36;i++){c.fillStyle=['#e86a8a','#f2d14a','#fff'][i%3];c.beginPath();c.arc(r()*W,350+r()*90,3,0,7);c.fill()}
for(const[x,y,z]of m?[[330,320,1.2],[520,325,1],[720,312,1.3],[620,335,.8]]:[[60,330,1],[330,335,.9],[770,335,1]]){c.fillStyle='#4a3220';c.fillRect(x-5*z,y-40*z,10*z,45*z);c.fillStyle=m?'#3f8a3a':'#3a4a28';c.beginPath();c.arc(x,y-55*z,30*z,0,7);c.fill();c.fillStyle=m?'#58a84a':'#46582f';c.beginPath();c.arc(x-9*z,y-62*z,18*z,0,7);c.fill()}}
function cine(m,done){scr('game');const wrap=E('div','wrap'),cv=E('canvas'),cap=E('div','cap'),c=cv.getContext('2d'),id=run,dur=m?10:13.5,fl={};let lw=0,lh=0,sc=1,f2=0,lc='',vw=W,vh=H,dp=1,camx=0,camy=0;
const fit=()=>{const w=wrap.clientWidth,h=wrap.clientHeight,d=window.devicePixelRatio||1;sc=w>=h?Math.max(w/W,h/H):w/460;vw=w/sc;vh=h/sc;dp=d;cv.style.width='100%';cv.style.height='100%';lw=w;lh=h;cv.width=Math.round(w*d);cv.height=Math.round(h*d)};
const end=()=>{if(f2)return;f2=1;done()};wrap.append(cv,cap,btn('Passer',end,'btn sm skip'));app.append(wrap);fit();window.onresize=fit;
const CP=m?[[.4,'La porte cède une dernière fois.'],[4.6,'Dehors. Enfin dehors.'],[7,'L\'herbe, le vent, le ciel : tout ce que le bâtiment vous avait pris.']]:[[0,'Un château au bout du chemin. La porte est entrouverte.'],[6.9,'La porte claque dans votre dos.'],[9.2,'Verrouillée. Pas de poignée de ce côté.'],[11.6,'Il doit bien exister une autre sortie.']];
const t0=performance.now();(function f(now){if(id!==run||f2)return;const t=(now-t0)/1e3;if(wrap.clientWidth!==lw||wrap.clientHeight!==lh)fit();if(t>=dur){end();return}
const q=CP.filter(x=>x[0]<=t).pop(),tx=q?q[1]:'';if(tx!==lc){lc=tx;cap.textContent=tx}
const hx=m?111+309*Math.min(1,Math.max(0,(t-.8)/3.7)):t<6.7?60+500*Math.min(1,t/5.6):430-260*Math.min(1,Math.max(0,(t-7.2)/1.4));camx=vw>=W?(W-vw)/2:Math.min(W-vw,Math.max(0,hx-vw/2));camy=(H-vh)/2;c.setTransform(sc*dp,0,0,sc*dp,-camx*sc*dp,-camy*sc*dp);c.fillStyle=m?'#5aa8e6':t<6.7?'#d98a5a':'#060403';c.fillRect(camx-9,camy-9,vw+18,vh+18);c.fillStyle=m?'#5f9c40':t<6.7?'#52662f':'#060403';c.fillRect(camx-9,H-2,vw+18,Math.max(0,camy+vh-H)+12);
c.save();if(m){world(c,t,1);castle(c,20,.7,Math.min(1,t/1.5));const x=111+309*Math.min(1,Math.max(0,(t-.8)/3.7)),yb=t>4.5?-Math.abs(Math.sin((t-4.5)*5))*24:0;
for(let i=0;i<5;i++){const bx=(t*60+i*170)%900-50,by=70+i*22+Math.sin(t*3+i)*6,fl2=Math.sin(t*10+i)*5;c.strokeStyle='#222';c.lineWidth=2;c.beginPath();c.moveTo(bx-9,by+fl2);c.lineTo(bx,by);c.lineTo(bx+9,by+fl2);c.stroke()}
c.globalAlpha=Math.min(1,t/.8);H2(c,x,395+yb,1,t<4.5?t*10:0,1.6,t>4.5?1:0);c.globalAlpha=1;if(t>4.5&&!fl.a){fl.a=1;fx.niveau()}}
else{if(t>6.2&&t<7.1)c.translate((Math.random()-.5)*10*(1-(t-6.2)/.9),0);
if(t<6.7){world(c,t,0);castle(c,430,1,t<4.3?0:t<5.3?t-4.3:t<6.2?1:Math.max(0,1-(t-6.2)/.5));if(t<6.2){c.globalAlpha=t>5.4?Math.max(0,1-(t-5.4)/.8):1;H2(c,60+500*Math.min(1,t/5.6),390,1,t*10,1.3,0);c.globalAlpha=1}}
else{if(!fl.a){fl.a=1;fx.porte()}c.fillStyle='#4a2f18';c.fillRect(50,150,70,235);c.fillStyle='rgba(0,0,0,.35)';for(let i=1;i<4;i++)c.fillRect(50+i*17,150,2,235);
const hx=430-260*Math.min(1,Math.max(0,(t-7.2)/1.4)),kn=t>8.8&&Math.sin(t*12)>0,gl=c.createRadialGradient(hx,330,10,hx,330,230);gl.addColorStop(0,'rgba(255,190,100,.45)');gl.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gl;c.fillRect(0,0,W,H);H2(c,hx,385,-1,t<8.6?t*10:0,1.8,kn?1:0);
if(t<7.2){c.fillStyle='rgba(255,255,255,'+(1-(t-6.7)/.5)+')';c.fillRect(camx-9,camy-9,vw+18,vh+18)}}}
c.restore();requestAnimationFrame(f)})(performance.now())}
function menu(){const sv=rd(K),has=valid(sv);S=null;scr('menu');app.append(E('h1','title','Le Dernier Verrou'),E('p','sub','Une porte. Trente pièces. Un seul secret.'));
const m=E('nav','mn'),r=btn('Reprendre',()=>{goFS();S=sv;play()});r.disabled=!has;
const cr=E('div','credit','Une production'),nm=E('b',null,'W.HICHAM');cr.append(nm);m.append(btn('Nouvelle partie',()=>has?ask('Une progression existe déjà. La supprimer pour recommencer ?',newG):newG()),r,btn('Paramètres',sett),btn('Réinitialiser',reset),btn('Plein écran',fs));app.append(m,cr)}
function newG(){goFS();S={v:2,lv:0,done:[],inv:[],found:[],hints:{},t:0};play()}
function reset(){scr('menu');app.append(E('h1','title','Réinitialiser'));const m=E('nav','mn');
m.append(btn('Effacer la progression',()=>ask('Supprimer définitivement la progression ?',()=>{try{localStorage.removeItem(K)}catch(e){}toast('Progression effacée')})),btn('Paramètres par défaut',()=>ask('Rétablir tous les paramètres ?',()=>{P=Object.assign({},def);savP();toast('Paramètres rétablis')})),btn('Retour',menu));app.append(m)}
function sett(){scr('menu');app.append(E('h1','title','Paramètres'),E('p','sub',''));const g=E('div','set'),row=(l,el)=>g.append(E('label',null,l),el);
const sl=k=>{const i=E('input');i.type='range';i.min=0;i.max=1;i.step=.05;i.value=P[k];i.oninput=()=>{P[k]=+i.value;savP()};i.onchange=fx.clic;return i};
const ck=k=>{const i=E('input');i.type='checkbox';i.checked=P[k];i.onchange=()=>{P[k]=i.checked;savP();fx.clic()};return i};
row('Volume général',sl('m'));row('Volume musique',sl('mu'));row('Volume effets',sl('fx'));row('Musique',ck('mo'));row('Effets sonores',ck('fo'));
const q=E('select');[['h','Haute'],['l','Légère']].forEach(([v,t])=>{const o=E('option',null,t);o.value=v;q.append(o)});q.value=P.q;q.onchange=()=>{P.q=q.value;savP()};row('Qualité graphique',q);
app.append(g,btn('Valeurs par défaut',()=>{P=Object.assign({},def);savP();sett()}),btn('Retour',menu))}
function play(){if(S.lv===0&&!S.intro){S.intro=1;wr(K,S);return cine(0,play)}const L=LV[S.lv],n=S.lv;scr('game');save();const mob=matchMedia('(pointer:coarse)').matches||'ontouchstart' in window;if(mob)app.classList.add('mob');
const hd=E('header'),tm=E('span'),wrap=E('div','wrap'),cv=E('canvas'),inv=E('div','inv'),cx=cv.getContext('2d'),T=tex(L),id=run;wrap.append(cv);
const say=t=>{wrap.querySelector('.say')?.remove();const d=E('div','say',t);d.onclick=()=>d.remove();wrap.append(d);clearTimeout(say.h);say.h=setTimeout(()=>d.remove(),mob?5500:12000)};
const ri=()=>{inv.replaceChildren(E('b',null,'Sur moi'));const ks=S.inv;ks.forEach((x,i)=>{const k=x.indexOf('Clé')===0,e=E('div','slot'+(k?'':' note')+(i===ks.length-1?' pop':''));if(k)e.append(E('i','key'));e.append(E('em',null,k?'Clé':x.replace('Niv. ','N')));e.onclick=()=>say(k?'Une clé : elle ouvre la porte de cette pièce.':'Carnet : '+x+'.');inv.append(e)});for(let i=ks.length;i<4;i++)inv.append(E('div','slot empty'));inv.scrollLeft=inv.scrollWidth};ri();
const kn='k'+n,hasK=()=>S.found.includes(kn),obs=L.o.concat([L.lk]),door={door:1,x:770,y:225,n:'Porte'};
hd.append(E('span',null,mob?'Niv. '+(n+1)+'/30':'Niveau '+(n+1)+' sur 30 — '+L.nm),tm,btn('Menu',menu,'btn sm'));app.append(hd,wrap,inv);
let lw=0,lh=0,sc=1,dp=1,vw=W,vh=H,camx=0,camy=0;const fit=()=>{const w=wrap.clientWidth,h=wrap.clientHeight;dp=window.devicePixelRatio||1;sc=mob?Math.min(Math.max(w/W,h/H),w/340):Math.min(w/W,h/H);vw=w/sc;vh=h/sc;cv.style.width='100%';cv.style.height='100%';lw=w;lh=h;cv.width=Math.round(w*dp);cv.height=Math.round(h*dp)};fit();window.onresize=fit;
let dead=0,lvT=0,jx=0,jy=0,px=70,py=250,dir=1,wt=0,tgt=null,near=null,sp=0,last=performance.now(),lt=-1;const keys={};
const blocked=(x,y)=>x<26||x>736||y<86||y>430||obs.some(o=>{const[w,h]=sz(o);return Math.abs(x-o.x)<w/2+10&&Math.abs(y-o.y)<h/2+8});
const finish=txt=>{S.found.push(kn);S.inv=S.inv.filter(x=>x.indexOf('Clé')!==0);S.inv.push('Clé du niveau '+(n+1));fx.trouve();save();ri();say(txt)};
const lock=()=>{if(hasK()){say('Déjà ouvert.');return}if(!L.c){finish('Le coffre n\'est pas fermé : une clé de laiton repose au fond.');return}
const v=E('div','veil'),b=E('div','box'),d=[0,0,0,0],r=E('div'),rw=E('div','row');b.append(E('p',null,L.lk.n));
d.forEach((_,i)=>{const k=E('button','dg','0');k.onclick=()=>{d[i]=(d[i]+1)%10;k.textContent=d[i];fx.meca()};r.append(k)});
rw.append(btn('Essayer',()=>{if(d.join('')===L.c){v.remove();finish(L.g)}else{fx.non();b.animate([{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'none'}],200)}}),btn('Fermer',()=>v.remove()));b.append(r,rw);v.append(b);wrap.append(v)};
const open=()=>{if(!hasK()){fx.non();say('La porte est verrouillée. Il manque une clé.');return}fx.porte();app.classList.add('fade');
setTimeout(()=>{S.done.push(n);S.inv=S.inv.filter(x=>x.indexOf('Clé')!==0);if(L.c)S.inv.push('Niv. '+(n+1)+' : '+L.c);if(n===29){wr(K,S);return cine(1,fin)}S.lv=n+1;fx.niveau();play()},900)};
const act=o=>{if(dead)return;tgt=null;if(o.door)return open();if(o.lk)return lock();fx.meca();say(o.n+' — '+o.t);const i=n+'-'+o.sh;if(!S.found.includes(i)){S.found.push(i);save()}};
const nearest=()=>{let b=null,bd=88;for(const o of obs.concat([door])){const d=Math.hypot(o.x-px,o.y-py);if(d<(o.door?60:bd)&&(!b||d<bd)){b=o;bd=d}}return b};
addEventListener('keydown',function kd(e){if(id!==run){removeEventListener('keydown',kd);return}const k=e.key.toLowerCase();if(' e enter'.split(' ').includes(k)||k===' '){e.preventDefault();if(near&&!wrap.querySelector('.veil'))act(near);return}keys[k]=1;if(k.startsWith('arrow'))e.preventDefault()});
addEventListener('keyup',function ku(e){if(id!==run){removeEventListener('keyup',ku);return}keys[e.key.toLowerCase()]=0});
cv.onpointerdown=e=>{ac();const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/sc+camx,y=(e.clientY-r.top)/sc+camy;let o=x>715&&Math.abs(y-225)<75?door:obs.find(o=>{const[w,h]=sz(o);return Math.abs(x-o.x)<w/2+14&&Math.abs(y-o.y)<h/2+14});tgt=o?{x:o.door?735:o.x,y:o.door?225:o.y+sz(o)[1]/2+16,o}:{x:Math.min(736,Math.max(26,x)),y:Math.min(430,Math.max(86,y))}};
const dk=()=>0;
function draw(t){cx.drawImage(T,0,0,W,H);
cx.fillStyle='#2b1d10';cx.fillRect(758,168,42,116);cx.fillStyle='#0d0805';cx.fillRect(764,176,36,106);cx.fillStyle=hasK()?'#c9a45a':'#6b5a3a';cx.beginPath();cx.arc(770,228,4,0,7);cx.fill();
const it=obs.map(o=>({y:o.y,f:()=>obj(o,t)}));it.push({y:py,f:()=>hero()});it.sort((a,b)=>a.y-b.y).forEach(a=>a.f());
if(dead){const d=dead.t,pr=Math.min(1,Math.max(0,(d-.3)/1.3)),gt=Math.min(780,Math.max(px+140,500)),gx=785+(gt-785)*pr,gy=280+(py-280)*pr;if(d>.3&&d<2.4){GD(cx,gx,gy,-1,d*9,d>1.6)}
if(d>1.9&&d<2.25){const u=(d-1.9)/.35,sx=gx-30,sy=gy-32,tx=px,ty=py-22,x=sx+(tx-sx)*u,y=sy+(ty-sy)*u,a=Math.atan2(ty-sy,tx-sx);cx.strokeStyle='#e8d8b0';cx.lineWidth=2;cx.beginPath();cx.moveTo(x-Math.cos(a)*14,y-Math.sin(a)*14);cx.lineTo(x,y);cx.stroke();cx.fillStyle='#c0392b';cx.beginPath();cx.arc(x,y,2.5,0,7);cx.fill()}
if(d>2.25){cx.fillStyle='rgba(170,0,0,'+.35*Math.max(0,1-(d-2.25)/.5)+')';cx.fillRect(0,0,W,H)}}
if(near&&!dead){cx.font='15px Georgia';cx.textAlign='center';cx.fillStyle='#f2dfae';cx.fillText(near.n+'  [E]',near.door?700:near.x,near.door?200:near.y-sz(near)[1]/2-14)}
const d=L.th[4];if(P.q==='l'){cx.fillStyle='rgba(0,0,0,'+d*.6+')';cx.fillRect(0,0,W,H)}else{const a=d*(1+.05*Math.sin(t/180)),g=cx.createRadialGradient(px,py-12,50,px,py-12,300);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,'+Math.min(.95,a)+')');cx.fillStyle=g;cx.fillRect(0,0,W,H)}if(dead&&dead.t>3.6){cx.fillStyle='rgba(0,0,0,'+Math.min(1,(dead.t-3.6)/.65)+')';cx.fillRect(0,0,W,H)}}
const sz2=o=>o.door?[0,0]:sz(o);
function obj(o,t){const[w,h]=sz(o),x=o.x,y=o.y;cx.fillStyle='rgba(0,0,0,.35)';cx.beginPath();cx.ellipse(x,y+h/2,w/2+6,8,0,0,7);cx.fill();
if(o.lk){cx.fillStyle='#4a2f18';cx.fillRect(x-w/2,y-h/2,w,h);cx.fillStyle='#6b4a2c';cx.fillRect(x-w/2,y-h/2,w,10);cx.fillStyle='#2a1a0c';cx.fillRect(x-w/2+10,y-h/2,6,h);cx.fillRect(x+w/2-16,y-h/2,6,h);cx.fillStyle=hasK()?'#8a8a6a':'#c9a45a';cx.fillRect(x-5,y-4,10,12)}
else if(o.sh===0){cx.fillStyle='#3b2a1a';cx.fillRect(x-w/2,y-h/2,w,h);cx.fillStyle='#5b4228';cx.fillRect(x-w/2,y-h/2,w,8);cx.fillStyle='rgba(0,0,0,.3)';for(let i=1;i<4;i++)cx.fillRect(x-w/2+i*16,y-h/2+8,2,h-8)}
else if(o.sh===1){cx.fillStyle='#2e2016';cx.fillRect(x-w/2,y-h/2,w,h);for(let r=0;r<3;r++){cx.fillStyle='#4d3822';cx.fillRect(x-w/2+3,y-h/2+6+r*20,w-6,3);for(let b=0;b<5;b++){cx.fillStyle=['#6a2a24','#2a4a3a','#3a3a6a','#7a6a2a'][(b+r)%4];cx.fillRect(x-w/2+5+b*8,y-h/2+10+r*20,6,12)}}}
else{cx.fillStyle='#3a3026';cx.beginPath();cx.ellipse(x,y,w/2,h/2,0,0,7);cx.fill();cx.strokeStyle='#6b5a3a';cx.lineWidth=3;cx.beginPath();cx.ellipse(x,y-6,w/2-4,h/2-8,0,0,7);cx.stroke();cx.fillStyle='#8a7a5a';cx.beginPath();cx.arc(x,y-6,4,0,7);cx.fill()}
if(!(o.lk?hasK():S.found.includes(n+'-'+o.sh))){cx.fillStyle='rgba(230,190,100,'+(.5+.4*Math.sin(t/300))+')';cx.beginPath();cx.arc(x,y-h/2-8,3,0,7);cx.fill()}}
const hero=()=>{if(dead&&dead.t>2.25){cx.save();cx.translate(px,py);cx.rotate(Math.min(1,(dead.t-2.25)/.35)*1.5*dir);cx.translate(-px,-py);H2(cx,px,py,dir,0,1,0);cx.restore()}else H2(cx,px,py,dir,wt,1,0)};
const respawn=()=>{const p=Math.max(0,n-1);[p,n].forEach(l=>{S.found=S.found.filter(x=>x.indexOf(l+'-')!==0&&x!=='k'+l);S.done=S.done.filter(x=>x!==l)});S.inv=S.inv.filter(x=>x.indexOf('Clé')!==0&&x.indexOf('Niv. '+(p+1)+' :')!==0);S.lv=p;play()};
function loop(t){if(id!==run)return;const dt=Math.min(.05,(t-last)/1e3);last=t;if(!dead){lvT+=dt;if(lvT>=50){dead={t:0,f:{}};tgt=null;jx=jy=0;wrap.querySelector('.veil')?.remove();fx.porte();say('Le gardien du château vous a trouvé !')}}else{dead.t+=dt;if(dead.t>1.9&&!dead.f.s){dead.f.s=1;tone(1200,.15,'sawtooth',.07)}if(dead.t>2.25&&!dead.f.h){dead.f.h=1;fx.non()}if(dead.t>4.25){return respawn()}}const k=keys;let dx=(k.arrowright||k.d?1:0)-(k.arrowleft||k.a||k.q?1:0),dy=(k.arrowdown||k.s?1:0)-(k.arrowup||k.w||k.z?1:0);
if(dead){dx=dy=0;tgt=null}else if(jx||jy){dx=jx;dy=jy}if(dx||dy)tgt=null;else if(tgt){const ex=tgt.x-px,ey=tgt.y-py,d=Math.hypot(ex,ey);if(tgt.o&&Math.hypot(tgt.o.x-px,tgt.o.y-py)<(tgt.o.door?70:80)){act(tgt.o)}else if(d<5)tgt=null;else{dx=ex/d;dy=ey/d}}
if(dx||dy){const m=Math.hypot(dx,dy),v=190*dt*Math.min(1,m)/m,ox=px,oy=py;if(!blocked(px+dx*v,py))px+=dx*v;if(!blocked(px,py+dy*v))py+=dy*v;if(px===ox&&py===oy)tgt=null;else{if(dx)dir=dx>0?1:-1;wt+=dt*11;sp+=dt;if(sp>.3){sp=0;fx.pas()}}}
near=nearest();const s=Math.max(0,Math.ceil(50-lvT));if(s!==lt){lt=s;tm.textContent='Gardien : '+s+' s';tm.className=s<=10?'hot':''}if(wrap.clientWidth!==lw||wrap.clientHeight!==lh)fit();camx=vw>=W?(W-vw)/2:Math.min(W-vw,Math.max(0,px-vw/2));camy=vh>=H?(H-vh)/2:Math.min(H-vh,Math.max(0,py-vh/2+20));cx.setTransform(sc*dp,0,0,sc*dp,-camx*sc*dp,-camy*sc*dp);cx.fillStyle='#050403';cx.fillRect(camx-5,camy-5,vw+10,vh+10);draw(t);requestAnimationFrame(loop)}
const touch=mob;
if(touch){const jo=E('div','joy'),kb=E('div','knob');jo.append(kb);wrap.append(jo,btn('Agir',()=>{if(near&&!wrap.querySelector('.veil'))act(near)},'act'));
const mv=e=>{const r=jo.getBoundingClientRect(),R=r.width/2;let x=e.clientX-r.left-R,y=e.clientY-r.top-R;const m=Math.hypot(x,y);if(m>R){x*=R/m;y*=R/m}kb.style.transform='translate('+x+'px,'+y+'px)';jx=x/R;jy=y/R;if(Math.hypot(jx,jy)<.2)jx=jy=0};
jo.onpointerdown=e=>{jo.setPointerCapture(e.pointerId);mv(e)};jo.onpointermove=e=>{if(jo.hasPointerCapture(e.pointerId))mv(e)};jo.onpointerup=jo.onpointercancel=()=>{kb.style.transform='';jx=jy=0}}
say(L.intro+' Le gardien revient dans 50 s.'+(touch?' Joystick pour marcher, Agir pour examiner.':' Flèches ou ZQSD pour marcher, E pour examiner, ou cliquez la pièce.'));requestAnimationFrame(loop)}
function fin(){scr('menu end');app.append(E('h1','title','Le dernier verrou'),E('p',null,D.fin),E('p','sub','Temps de jeu : '+Math.floor(S.t/60)+' min '+String(S.t%60).padStart(2,'0')+' s'),btn('Menu principal',menu))}
setInterval(()=>{if(S&&app.classList.contains('game')){S.t++;if(S.t%15===0)wr(K,S)}},1000);
fetch('data.json').then(r=>r.json()).then(d=>{if(!d||!Array.isArray(d.lv)||d.lv.length!==30)throw 0;D=d;mk();menu()}).catch(()=>{scr('menu');app.append(E('p','sub','Impossible de charger data.json. Le jeu doit être servi par un hébergeur web (http ou https), et non ouvert directement depuis le disque.'))});
})();
