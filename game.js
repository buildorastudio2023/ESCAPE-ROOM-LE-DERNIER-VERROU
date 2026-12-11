(()=>{'use strict';
const K='dv_save',KS='dv_set',app=document.getElementById('app');
const E=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const rd=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const wr=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
const def={m:.8,mu:.4,fx:.8,mo:true,fo:true,q:'h'};
let D,S=null,P=Object.assign({},def);
const s0=rd(KS);if(s0&&typeof s0==='object')for(const k in def)if(typeof s0[k]===typeof def[k])P[k]=typeof def[k]==='number'?Math.min(1,Math.max(0,s0[k])):s0[k];
const valid=s=>s&&typeof s==='object'&&s.v===1&&Number.isInteger(s.lv)&&s.lv>=0&&s.lv<10&&Array.isArray(s.inv)&&Array.isArray(s.found)&&Array.isArray(s.done)&&s.hints&&typeof s.hints==='object'&&Number.isFinite(s.t)&&s.inv.every(x=>typeof x==='string')&&s.found.every(x=>typeof x==='string');
let AC;const ac=()=>{if(!AC)try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}if(AC&&AC.state==='suspended')AC.resume();return AC};
function tone(f,d,ty,v,at){const a=ac();if(!a||!P.fo)return;const t=a.currentTime+(at||0),o=a.createOscillator(),g=a.createGain();o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(Math.max(.0001,v*P.m*P.fx),t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d)}
const fx={clic:()=>tone(520,.08,'square',.05),ok:()=>{tone(440,.25,'triangle',.12);tone(660,.3,'triangle',.12,.12)},non:()=>tone(110,.3,'sawtooth',.08),trouve:()=>{tone(880,.2,'sine',.1);tone(1180,.35,'sine',.08,.1)},porte:()=>{tone(70,.7,'sawtooth',.1);tone(55,.9,'square',.06,.2)},niveau:()=>[392,494,587,784].forEach((f,i)=>tone(f,.5,'triangle',.12,i*.16)),meca:()=>tone(180,.12,'square',.06)};
setInterval(()=>{const a=ac();if(!a||!P.mo||a.state!=='running')return;const t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.value=[110,130.8,146.8,164.8,196,220][Math.random()*6|0];g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(Math.max(.0001,.1*P.m*P.mu),t+1.2);g.gain.exponentialRampToValueAtTime(.0001,t+3.5);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+3.6)},2600);
const toast=m=>{const t=E('div','toast',m);document.body.append(t);setTimeout(()=>t.remove(),1800)};
const save=()=>toast(S&&wr(K,S)?'Progression sauvegardée':'Sauvegarde indisponible');
const savP=()=>{if(!wr(KS,P))toast('Paramètres non enregistrés')};
const scr=c=>{app.replaceChildren();app.className=(c||'')+(P.q==='l'?' hq-l':'');return app};
const btn=(t,f,c)=>{const b=E('button',c||'btn',t);b.onclick=()=>{fx.clic();f()};return b};
const ask=(m,y)=>{const o=E('div','veil'),b=E('div','box'),r=E('div','row');b.append(E('p',null,m));r.append(btn('Confirmer',()=>{o.remove();y()}),btn('Annuler',()=>o.remove()));b.append(r);o.append(b);app.append(o)};
const fs=()=>{try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}catch(e){}};
function menu(){const sv=rd(K),has=valid(sv);S=null;scr('menu');
app.append(E('h1','title','Le Dernier Verrou'),E('p','sub','Une porte. Dix pièces. Un seul secret.'));
const m=E('nav','mn'),r=btn('Reprendre',()=>{S=sv;play()});r.disabled=!has;
m.append(btn('Nouvelle partie',()=>has?ask('Une progression existe déjà. La supprimer pour recommencer ?',newG):newG()),r,btn('Paramètres',sett),btn('Réinitialiser',reset),btn('Plein écran',fs));app.append(m)}
function newG(){S={v:1,lv:0,done:[],inv:[],found:[],hints:{},t:0};save();play()}
function reset(){scr('menu');app.append(E('h1','title','Réinitialiser'));const m=E('nav','mn');
m.append(btn('Effacer la progression',()=>ask('Supprimer définitivement la progression ?',()=>{try{localStorage.removeItem(K)}catch(e){}toast('Progression effacée')})),btn('Paramètres par défaut',()=>ask('Rétablir tous les paramètres ?',()=>{P=Object.assign({},def);savP();toast('Paramètres rétablis')})),btn('Retour',menu));app.append(m)}
function sett(){scr('menu');app.append(E('h1','title','Paramètres'));app.append(E('p','sub',''));const g=E('div','set');
const row=(l,el)=>g.append(E('label',null,l),el);
const sl=k=>{const i=E('input');i.type='range';i.min=0;i.max=1;i.step=.05;i.value=P[k];i.oninput=()=>{P[k]=+i.value;savP()};i.onchange=fx.clic;return i};
const ck=k=>{const i=E('input');i.type='checkbox';i.checked=P[k];i.onchange=()=>{P[k]=i.checked;savP();fx.clic()};return i};
row('Volume général',sl('m'));row('Volume musique',sl('mu'));row('Volume effets',sl('fx'));row('Musique',ck('mo'));row('Effets sonores',ck('fo'));
const q=E('select');[['h','Haute'],['l','Légère']].forEach(([v,t])=>{const o=E('option',null,t);o.value=v;q.append(o)});q.value=P.q;q.onchange=()=>{P.q=q.value;savP();app.classList.toggle('hq-l',P.q==='l')};row('Qualité graphique',q);
app.append(g,btn('Valeurs par défaut',()=>{P=Object.assign({},def);savP();sett()}),btn('Retour',menu))}
function play(){const L=D.levels[S.lv],n=S.lv;scr('game');app.style.setProperty('--a',L.c[0]);app.style.setProperty('--b',L.c[1]);save();
const hd=E('header'),tm=E('span'),st=E('div','stage'),inv=E('div','inv'),say=t=>{st.querySelector('.say')?.remove();const d=E('div','say',t);d.onclick=()=>d.remove();st.append(d)};
const clk=()=>{const s=S.t;tm.textContent=Math.floor(s/60)+' min '+String(s%60).padStart(2,'0')+' s'};clk();
const ri=()=>{inv.replaceChildren(E('b',null,'Carnet'));S.inv.forEach(x=>inv.append(E('b',null,x)))};ri();
const kn='k'+n,hasK=()=>S.found.includes(kn);
hd.append(E('span',null,'Niveau '+(n+1)+' sur 10 — '+L.n),tm,btn('Aide',()=>{const h=S.hints[n]||0;say('Indice : '+L.h[Math.min(h,L.h.length-1)]);S.hints[n]=Math.min(h+1,L.h.length);save()},'btn sm'),btn('Menu',menu,'btn sm'));
L.o.forEach(([x,y,nm,tx],i)=>{const o=E('div','o'+(S.found.includes(n+'-'+i)?' vu':''));o.style.left=x+'%';o.style.top=y+'%';o.dataset.n=nm;o.onclick=()=>{fx.meca();say(nm+' — '+tx);const id=n+'-'+i;if(!S.found.includes(id)){S.found.push(id);o.classList.add('vu');save()}};st.append(o)});
const finish=()=>{S.found.push(kn);S.inv=S.inv.filter(x=>x.indexOf('Clé')!==0);S.inv.push('Clé du niveau '+(n+1));fx.trouve();save();ri();say(L.g)};
const p=L.p,lk=E('div','o lk'+(hasK()?' vu':''));lk.style.left=p[0]+'%';lk.style.top=p[1]+'%';lk.dataset.n=p[2];
lk.onclick=()=>{if(hasK()){say('Déjà ouvert.');return}if(!L.code){finish();return}
const v=E('div','veil'),b=E('div','box'),d=[0,0,0,0],r=E('div');b.append(E('p',null,p[2]));
d.forEach((_,i)=>{const k=E('button','dg','0');k.onclick=()=>{d[i]=(d[i]+1)%10;k.textContent=d[i];fx.meca()};r.append(k)});
const rw=E('div','row');rw.append(btn('Essayer',()=>{if(d.join('')===L.code){v.remove();S.done.includes(n)||0;fx.ok();finish()}else{fx.non();b.animate([{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'none'}],200)}}),btn('Fermer',()=>v.remove()));b.append(r,rw);v.append(b);st.append(v)};st.append(lk);
const dr=E('div','o door');dr.dataset.n='Porte';dr.onclick=()=>{if(!hasK()){fx.non();say('La porte est verrouillée. Il manque une clé.');return}fx.porte();app.classList.add('fade');
setTimeout(()=>{S.done.push(n);S.inv=S.inv.filter(x=>x.indexOf('Clé')!==0);if(L.code)S.inv.push('Niveau '+(n+1)+' : '+L.code);if(n===9){S.t=S.t;wr(K,S);return fin()}S.lv=n+1;fx.niveau();play()},900)};st.append(dr);
app.append(hd,st,inv);say(L.s)}
function fin(){scr('menu end');app.append(E('h1','title','Le dernier verrou'),E('p',null,D.fin),E('p','sub','Temps de jeu : '+Math.floor(S.t/60)+' min '+String(S.t%60).padStart(2,'0')+' s'),btn('Menu principal',menu))}
setInterval(()=>{if(S&&app.classList.contains('game')){S.t++;if(S.t%15===0)wr(K,S)}},1000);
const hdr=app.parentNode;
fetch('data.json').then(r=>r.json()).then(d=>{if(!d||!Array.isArray(d.levels)||d.levels.length!==10)throw 0;D=d;menu()}).catch(()=>{scr('menu');app.append(E('p','sub','Impossible de charger data.json. Le jeu doit être servi par un hébergeur web (http ou https), et non ouvert directement depuis le disque.'))});
})();
