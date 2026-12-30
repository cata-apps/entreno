import {EXERCISES as E,GROUPS,ROUTINES,SESSIONS,duration} from './data.js';
import {POSES,figure} from './poses.js';
import {demo,mini,mapa,corto} from './figuras-gym.js';
import {db,load,save,replace,num,parseBackup,routine,lastSets,history,nextId,isRecord,volume,unsaved} from './store.js';
const $=s=>document.querySelector(s),app=$('#app'),rest=$('#rest');
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const fmt=n=>n.toLocaleString('es-ES',{maximumFractionDigits:1});
const mmss=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
const date=(t,o={weekday:'long',day:'numeric',month:'long'})=>new Date(t).toLocaleDateString('es-ES',o);
const short=t=>date(t,{day:'numeric',month:'short'});
const day=t=>new Date(t).toDateString();
const mins=s=>Math.round(duration(s)/60);
const plural=(n,a,b)=>`${n} ${n===1?a:b}`;
const setTxt=(s,id)=>s.w?`${fmt(s.w)} kg × ${s.r}`:`${s.r} ${E[id].unit==='s'?'s':'reps'}`;
const goal=e=>`${e.s} × ${e.min===e.max?e.min:e.min+' a '+e.max}${E[e.id].unit==='s'?' s':''}`;
const go=h=>{location.hash=h;};
const persist=()=>{try{save();return true;}catch{toast('No se ha podido guardar: falta espacio en el iPhone');return false;}};
let toastT;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2800);}

// ---------- Sonido, voz y pantalla encendida ----------
let ac;const unlock=()=>{try{ac??=new (window.AudioContext||window.webkitAudioContext)();if(ac.state!=='running')ac.resume();}catch{}};
function chime(f=[660],wait=0,len=.9){if(!db.settings.sound||!ac)return;f.forEach((hz,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+wait+i*.18;o.frequency.value=hz;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.3,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+len+.1);});}
const hush=()=>{try{speechSynthesis.cancel();}catch{}};
// Voces en español que el dispositivo deja usar a una web. Las sintéticas antiguas van al final.
const ROBOT=/^(Eddy|Flo|Grandma|Grandpa|Abuela|Abuelo|Reed|Rocko|Sandy|Shelley)\b/i;
function voices(){let l=[];try{l=speechSynthesis.getVoices();}catch{}const seen=new Set(),pais=new Intl.DisplayNames('es',{type:'region'});
  return l.filter(v=>/^es\b/i.test(v.lang)).map(v=>{const lang=v.lang.replace('_','-'),name=v.name.replace(/\s*\(.*/,''),reg=lang.split('-')[1];let p='';try{p=reg?pais.of(reg.toUpperCase()):'';}catch{}
    return {v,uri:v.voiceURI,lang,robot:ROBOT.test(name),label:`${name}${p?` (${p})`:''}${ROBOT.test(name)?', robótica':''}`};})
    .sort((a,b)=>a.robot-b.robot||(b.lang==='es-ES')-(a.lang==='es-ES')).filter(x=>!seen.has(x.label)&&seen.add(x.label));}
function say(t){if(!db.settings.voice||!('speechSynthesis' in window))return;hush();const u=new SpeechSynthesisUtterance(t),l=voices(),x=l.find(x=>x.uri===db.settings.voz)||l[0];u.lang=x?.lang||'es-ES';u.rate=.95;if(x)u.voice=x.v;speechSynthesis.speak(u);}
const voiceOpts=()=>{const l=voices(),on=l.some(x=>x.uri===db.settings.voz)?db.settings.voz:'';return `<option value="">Automática</option>${l.map(x=>`<option value="${esc(x.uri)}" ${x.uri===on?'selected':''}>${esc(x.label)}</option>`).join('')}`;};
const voiceUI=()=>`<label class="sw">Voz que guía<input type="checkbox" role="switch" data-setting="voice" ${db.settings.voice?'checked':''}></label><label class="sw">Decir el nombre en sánscrito<input type="checkbox" role="switch" data-setting="sanskrit" ${db.settings.sanskrit!==false?'checked':''}></label>
  <div class="sw"><label for="voz">Qué voz</label><select id="voz" data-setting="voz">${voiceOpts()}</select></div><button class="link" data-act="listen">Escuchar un ejemplo</button>`;
try{speechSynthesis.addEventListener('voiceschanged',()=>{const s=$('#voz');if(s)s.innerHTML=voiceOpts();});}catch{}
let lock=null,asking=false;async function awake(){const want=document.visibilityState==='visible'&&(route()[0]==='entreno'||play?.on);
  if(want&&!lock&&!asking&&navigator.wakeLock){asking=true;try{lock=await navigator.wakeLock.request('screen');lock.addEventListener('release',()=>lock=null);}catch{}asking=false;}else if(!want&&lock){lock.release();lock=null;}}

// ---------- Pantallas ----------
const back=(h,t='Volver')=>`<div class="top"><a class="link" href="#${h}">‹ ${t}</a></div>`;
const rowR=r=>`<li><a class="row chev" href="#rutina/${r.id}"><div><b>${esc(r.name)}</b><span class="soft small">${esc(r.desc||plural(r.ex.length,'ejercicio','ejercicios'))}</span></div></a></li>`;
const rowS=s=>`<li><a class="ses" href="#sesion/${s.id}">${figure({vinyasa:'guerrero2',fuerza:'guerrero3',caderas:'lagarto','estira-pierna':'cuadriceps','estira-torso':'cachorro','estira-todo':'costado',flex:'isquios',pilates:'toques','estira-base':'zancada'}[s.id])}<div><b>${s.name}</b><span class="small">${mins(s)} min</span><p class="soft small">${s.desc}</p></div></a></li>`;
const META=150; // minutos de cardio por semana
function cardioUI(mon){const w=db.cardio.filter(c=>c.at>=new Date(mon).setHours(0,0,0,0)),t=w.reduce((a,c)=>a+c.mins,0);
  return `<section class="tip cardio"><h2>Cardio</h2><p><b>${t}</b> de ${META} min esta semana</p><div class="prog"><i style="transform:scaleX(${Math.min(1,t/META)})"></i></div><p class="soft small">Caminar rápido, bici o cinta. Que puedas hablar, pero no cantar.</p>
  <div class="mas">${[10,20,35].map(m=>`<button data-act="cardio" data-m="${m}" aria-label="Añadir ${m} minutos de cardio">+${m} min</button>`).join('')}</div>${w.length?'<button class="link" data-act="uncardio">Deshacer el último</button>':''}</section>`;}
const V={
hoy(){
  const now=new Date(),mon=new Date(now);mon.setHours(12,0,0,0);mon.setDate(now.getDate()-(now.getDay()+6)%7);
  const G=new Set(db.logs.map(l=>day(l.at))),Y=new Set(db.yoga.map(l=>day(l.at)));
  const wk=['L','M','X','J','V','S','D'].map((d,i)=>{const x=new Date(mon);x.setDate(mon.getDate()+i);const k=day(x),g=G.has(k),y=Y.has(k);
    return `<span class="${g?'g ':''}${y?'y ':''}${k===day(now)?'now':''}">${d}<i aria-label="${date(x)}${g?', gym':''}${y?', yoga':''}">${x.getDate()}</i></span>`;}).join('');
  const r=routine(nextId(db.logs)),last=db.logs.at(-1),today=last&&day(last.at)===day(now);
  const doneY=Y.has(day(now));const sid=today?last.stretch||'estira-todo':db.yoga.at(-1)?.id==='flex'?'pilates':'flex',s=SESSIONS.find(s=>s.id===sid);
  const d=date(now),pend=db.active?0:unsaved(db);
  return `<h1>${d[0].toUpperCase()+d.slice(1)}</h1><div class="week">${wk}</div>
  ${pend?`<section class="tip"><p>${plural(pend,'sesión','sesiones')} sin copia de seguridad. Guárdala en Archivos, dentro de iCloud Drive.</p><button class="link" data-act="export">Guardar copia</button></section>`:''}
  ${db.active?`<section class="next"><p>Entreno en curso</p><h2>${esc(db.active.name)}</h2><p>${plural(count().done,'serie hecha','series hechas')} de ${count().all}</p><a class="btn" href="#entreno">Continuar</a></section>`
  :`<section class="next"><p>${today?'Próximo entreno':'Hoy toca'}</p><h2>${r.name}</h2><p>${r.desc}</p><ul>${r.ex.slice(0,4).map(e=>`<li>${E[e.id].name}</li>`).join('')}<li>y ${r.ex.length-4} más</li></ul><a class="btn" href="#rutina/${r.id}">Ver rutina</a></section>`}
  <a class="yo" href="#sesion/${s.id}"><div><p class="soft small">${today&&!doneY?'Para estirar ahora':'En casa'}</p><h2>${s.name}</h2><span>${mins(s)} min</span></div>${figure(today?'cachorro':sid==='pilates'?'toques':'isquios')}</a>${cardioUI(+mon)}`;
},
gym(){return `<h1>Gym</h1>${db.active?`<div class="stack"><a class="btn" href="#entreno">Continuar ${esc(db.active.name)}</a></div>`:''}
  <h2>Base fuerte</h2><p class="soft small">Cuerpo completo, dos o tres días por semana. Alterna A y B. Termina cada serie pudiendo hacer dos o tres repeticiones más.</p><ul class="list">${ROUTINES.filter(r=>r.id.startsWith('base')).map(rowR).join('')}</ul>
  <h2>Torso y pierna</h2><p class="soft small">Cuatro días por semana, con más carga.</p><ul class="list">${ROUTINES.filter(r=>!r.id.startsWith('base')).map(rowR).join('')}</ul>
  <h2>Mis rutinas</h2>${db.custom.length?`<ul class="list">${db.custom.map(rowR).join('')}</ul>`:'<p class="soft">Crea una desde cero, o abre una preparada y duplícala para cambiarla.</p>'}
  <div class="stack"><button class="btn alt" data-act="new">Crear rutina</button></div>`;},
rutina(id){const r=routine(id);if(!r)return null;const own=db.custom.includes(r);
  return `${back('gym','Gym')}<h1>${esc(r.name)}</h1><p class="soft">${esc(r.desc||plural(r.ex.length,'ejercicio','ejercicios'))}</p>
  <div class="stack">${db.active?`<a class="btn" href="#entreno">Continuar ${esc(db.active.name)}</a>`:`<button class="btn" data-act="start" data-id="${r.id}">Empezar entreno</button>`}</div>
  <ul class="list" style="margin-top:20px">${r.ex.map(e=>{const l=lastSets(db.logs,e.id);return `<li><a class="row chev" href="#ejercicio/${e.id}"><span class="gthumb">${mini(e.id)}</span><div><b>${E[e.id].name}</b><span class="soft small">${l?'Última vez: '+setTxt(l[0],e.id):E[e.id].gear}</span></div><span class="num">${goal(e)}</span></a></li>`;}).join('')}</ul>
  <div class="stack">${own?`<button class="btn alt" data-act="edit" data-id="${r.id}">Editar</button><button class="btn alt" data-act="delr" data-id="${r.id}" data-sure="Toca otra vez para borrar">Borrar rutina</button>`:`<button class="btn alt" data-act="dup" data-id="${r.id}">Duplicar y editar</button>`}</div>`;},
editar(){const d=db.draft;if(!d)return null;return `<div class="top"><button class="link" data-act="cancel">Cancelar</button></div><h1>${d.id?'Editar rutina':'Nueva rutina'}</h1>
  <label class="field">Nombre<input class="inp" data-draft="name" maxlength="40" value="${esc(d.name)}" placeholder="Por ejemplo, Glúteo y core"></label>
  ${d.ex.map((e,i)=>`<section class="ex"><h2>${E[e.id].name}</h2><div class="trip">${[['s','Series'],['min',E[e.id].unit==='s'?'Seg. mín.':'Reps mín.'],['max',E[e.id].unit==='s'?'Seg. máx.':'Reps máx.']].map(([k,l])=>`<label>${l}<input class="inp" inputmode="numeric" data-draft="${k}" data-i="${i}" value="${esc(e[k])}"></label>`).join('')}</div>
  <div class="tools">${i?`<button class="link" data-act="up" data-i="${i}">Subir</button>`:''}<button class="link" data-act="rm" data-i="${i}">Quitar</button></div></section>`).join('')}
  <div class="stack"><button class="btn alt" data-act="pick" data-mode="draft">Añadir ejercicio</button><button class="btn" data-act="saver">Guardar rutina</button></div>`;},
elegir(){if(!pick)return null;const f=pick.group;return `<div class="top"><button class="link" data-act="unpick">‹ Volver</button></div><h1>${pick.mode==='swap'?'Cambiar ejercicio':'Elegir ejercicio'}</h1>
  <div class="chips">${['Todos',...GROUPS].map(g=>`<button data-act="group" data-g="${g}" aria-pressed="${g===f}">${g}</button>`).join('')}</div>
  <ul class="list">${Object.values(E).filter(e=>f==='Todos'||e.group===f).map(e=>`<li><button class="row" data-act="choose" data-id="${e.id}"><span class="gthumb">${mini(e.id)}</span><div><b>${e.name}</b><span class="soft small">${corto(e.prin)}. ${e.gear}</span></div></button></li>`).join('')}</ul>`;},
entreno(){const a=db.active;if(!a)return null;const c=count();return `<div class="top"><a class="link" href="#hoy">‹ Hoy</a><span class="soft" id="elapsed"></span></div><h1>${esc(a.name)}</h1><p class="soft">${c.done} de ${plural(c.all,'serie','series')}</p><div class="prog"><i style="transform:scaleX(${c.all?c.done/c.all:0})"></i></div>
  ${a.ex.map((x,i)=>{const e=E[x.id],prev=lastSets(db.logs,x.id),t=x.goal;return `<section class="ex"><div class="exh"><button class="gthumb" data-act="menu" data-i="${i}" aria-label="Ver cómo se hace ${e.name}" aria-expanded="${menu===i}">${mini(x.id)}</button><div><h2>${e.name}</h2><p class="soft small">${corto(e.prin)}</p></div><button class="more" data-act="menu" data-i="${i}" aria-label="Opciones de ${e.name}" aria-expanded="${menu===i}">···</button></div><p class="soft small">Objetivo: ${goal(t)}. Descanso ${mmss(e.rest)}.</p>
  ${menu===i?`${demo(x.id,e.name)}<p>${e.cue}</p>${mapa(e)}<div class="tools"><button class="link" data-act="pick" data-mode="swap" data-i="${i}">Cambiar ejercicio</button><button class="link" data-act="rmset" data-i="${i}">Quitar última serie</button><button class="link" data-act="rmex" data-i="${i}" data-sure="Toca otra vez para quitarlo">Quitar ejercicio</button></div>`:''}
  <div class="set head" aria-hidden="true"><span></span><span>${e.gear==='Mancuernas'?'kg por mancuerna':e.gear==='Peso corporal'?'kg añadidos':'kg'}</span><span>${e.unit==='s'?'segundos':'reps'}</span><span></span></div>
  ${x.sets.map((s,j)=>{const p=prev?.[j]||prev?.at(-1);return `<div class="set${s.done?' done':''}"><span class="n">${j+1}</span><input class="inp" inputmode="decimal" data-set="w" data-i="${i}" data-j="${j}" value="${esc(s.w)}" placeholder="${p?.w?fmt(p.w):'0'}" aria-label="${e.name}, serie ${j+1}, kilos"><input class="inp" inputmode="numeric" data-set="r" data-i="${i}" data-j="${j}" value="${esc(s.r)}" placeholder="${p?p.r:t.min}" aria-label="${e.name}, serie ${j+1}, ${e.unit==='s'?'segundos':'repeticiones'}"><button class="chk" data-act="check" data-i="${i}" data-j="${j}" aria-pressed="${!!s.done}" aria-label="Serie ${j+1} hecha"><svg viewBox="0 0 24 24"><path d="M5 13l5 5L20 7"/></svg></button></div>`;}).join('')}
  <button class="link" data-act="addset" data-i="${i}">Añadir serie</button></section>`;}).join('')}
  <div class="stack"><button class="btn alt" data-act="pick" data-mode="add">Añadir ejercicio</button><button class="btn" data-act="finish" ${c.done?'':'disabled'} ${c.done<c.all?`data-sure="${plural(c.all-c.done,'serie','series')} sin hacer. Toca para terminar"`:''}>Terminar entreno</button><button class="btn alt" data-act="discard" data-sure="Toca otra vez para descartar">Descartar entreno</button></div>`;},
resumen(at){const l=db.logs.find(l=>l.at===+at);if(!l)return null;const s=SESSIONS.find(s=>s.id===l.stretch),v=volume(l);
  return `<h1>${esc(l.name)}, hecho</h1><dl class="facts"><dt>Duración</dt><dd>${l.mins} min</dd><dt>Series</dt><dd>${l.ex.reduce((a,e)=>a+e.sets.length,0)}</dd>${v?`<dt>Peso total movido</dt><dd>${fmt(v)} kg</dd>`:''}</dl>
  ${l.pr?.length?`<h2>Nuevas marcas</h2><ul class="list">${l.pr.map(id=>`<li><a class="row chev" href="#ejercicio/${id}"><div><b>${E[id].name}</b></div><span class="num">${setTxt(history([l],id)[0].best,id)}</span></a></li>`).join('')}</ul>`:''}
  ${s?`<a class="yo" style="margin-top:28px" href="#sesion/${s.id}"><div><p class="soft small">Para estirar ahora</p><h2>${s.name}</h2><span>${mins(s)} min</span></div>${figure('cachorro')}</a>`:''}<div class="stack"><a class="btn alt" href="#hoy">Volver a hoy</a></div>`;},
yoga(){return `<h1>Yoga y pilates</h1><h2>Sesiones cortas</h2><ul class="list">${SESSIONS.filter(s=>s.kind==='casa').map(rowS).join('')}</ul><h2>Yoga completo</h2><ul class="list">${SESSIONS.filter(s=>s.kind==='sesion').map(rowS).join('')}</ul><h2>Estirar tras el gym</h2><ul class="list">${SESSIONS.filter(s=>s.kind==='estirar').map(rowS).join('')}</ul>`;},
sesion(id){const s=SESSIONS.find(s=>s.id===id);if(!s)return null;const parts=[...new Set(s.steps.map(x=>x.part))];
  return `${back('yoga','Yoga y pilates')}<h1>${s.name}</h1><p class="soft">${mins(s)} min. ${s.desc}</p><div class="stack"><button class="btn yoga" data-act="play" data-id="${id}">Empezar sesión</button></div>
  <details class="voz"><summary>Voz y sánscrito</summary>${voiceUI()}</details>
  ${parts.map(p=>{const st=s.steps.filter(x=>x.part===p),m=new Map();st.forEach(x=>m.set(x.p,(m.get(x.p)||0)+x.s+x.prep));return `<h2>${p}, ${Math.max(1,Math.round(st.reduce((a,x)=>a+x.s+x.prep,0)/60))} min</h2><ul class="list">${[...m].map(([k])=>`<li class="row"><div class="thumb">${figure(k)}</div><div><b>${POSES[k].n}</b>${POSES[k].s&&POSES[k].s!==POSES[k].n?`<span class="soft small">${POSES[k].s}</span>`:''}</div></li>`).join('')}</ul>`;}).join('')}
  <p class="soft small" style="margin-top:24px">Si algo duele, sal de la postura. Notar estiramiento es normal; el dolor agudo, no.</p>`;},
practica(){if(!play)return null;const s=play.s,x=s.steps[play.i];if(play.end)return `<div class="stage">${figure('facil')}</div><h1>Sesión terminada</h1><p class="soft">${s.name}, ${Math.max(1,Math.round(play.real/60))} min.</p><div class="ctl" style="grid-template-columns:1fr"><button class="main" data-act="leave">Volver a hoy</button></div>`;
  const P=POSES[x.p],nx=s.steps[play.i+1];
  return `<div class="top"><button class="link" data-act="leave" data-sure="Toca otra vez para salir">Salir</button><span class="soft" id="left"></span></div><div class="prog"><i id="bar"></i></div>
  <div class="stage">${figure(x.p,x.side==='izquierdo')}</div><p class="soft" id="phase"></p><h1>${P.n}${x.side?', lado '+x.side:''}</h1>${P.s&&P.s!==P.n?`<p class="soft" lang="sa-Latn">${P.s}</p>`:''}<div class="clock" id="clock" role="timer"></div><p class="cue">${P.c}</p><p class="soft small">${nx?'Después: '+POSES[nx.p].n+(nx.side&&nx.side!==x.side?', lado '+nx.side:''):'Última postura'}</p>
  <div class="ctl"><button data-act="prev">Anterior</button><button class="main" data-act="toggle">${play.on?'Pausa':'Seguir'}</button><button data-act="skip">Siguiente</button></div>`;},
progreso(){const ids=[...new Set(db.logs.flatMap(l=>l.ex.map(e=>e.id)))],all=[...db.logs.map(l=>({at:l.at,n:l.name,m:l.mins,h:`resumen/${l.at}`})),...db.yoga.map(y=>({at:y.at,n:y.name,m:y.mins,h:`sesion/${esc(y.id)}`}))].sort((a,b)=>b.at-a.at);
  const w=Date.now()-28*864e5,g=db.logs.filter(l=>l.at>w),y=db.yoga.filter(l=>l.at>w);
  return `<h1>Progreso</h1>${all.length?`<h2>Últimas cuatro semanas</h2><dl class="facts" style="margin-top:4px"><dt>Entrenos de gym</dt><dd>${g.length}</dd><dt>Yoga y pilates</dt><dd>${y.length}</dd><dt>Cardio</dt><dd>${fmt(db.cardio.filter(c=>c.at>w).reduce((a,c)=>a+c.mins,0))} min</dd><dt>Minutos en total</dt><dd>${fmt([...g,...y,...db.cardio.filter(c=>c.at>w)].reduce((a,x)=>a+x.mins,0))}</dd></dl>`:'<div class="empty"><b>Aún no hay entrenos</b><p>Termina una rutina o una sesión y aquí verás tu historial y la evolución de cada ejercicio.</p></div>'}
  ${ids.length?`<h2>Por ejercicio</h2><ul class="list">${ids.map(id=>`<li><a class="row chev" href="#ejercicio/${id}"><div><b>${E[id].name}</b><span class="soft small">${plural(history(db.logs,id).length,'entreno','entrenos')}</span></div><span class="num">${setTxt(history(db.logs,id).at(-1).best,id)}</span></a></li>`).join('')}</ul>`:''}
  ${all.length?`<h2>Historial</h2><ul class="list">${all.slice(0,40).map(x=>`<li><a class="row chev" href="#${x.h}"><div><b>${esc(x.n)}</b><span class="soft small">${date(x.at)}</span></div><span class="num">${x.m} min</span></a></li>`).join('')}</ul>`:''}
  <h2>Ajustes</h2><label class="sw">Sonidos<input type="checkbox" role="switch" data-setting="sound" ${db.settings.sound?'checked':''}></label><h2>Voz de yoga</h2>${voiceUI()}
  <h2>Copia de seguridad</h2><p class="soft small">Tus datos se guardan solo en este iPhone. Guarda una copia de vez en cuando.</p><div class="stack"><button class="btn alt" data-act="export">Guardar copia</button><button class="btn alt" data-act="import" data-sure="Sustituirá tus datos. Toca otra vez">Recuperar copia</button></div><input type="file" id="file" accept=".json,application/json" hidden>`;},
ejercicio(id){if(!Object.hasOwn(E,id))return null;const e=E[id],h=history(db.logs,id);return `<div class="top"><button class="link" data-act="back">‹ Volver</button></div><h1>${e.name}</h1><p class="soft">${e.group}, ${e.gear.toLowerCase()}. Descanso ${mmss(e.rest)}.</p>${demo(id,e.name)}<p>${e.cue}</p>${mapa(e)}
  ${h.length?`<h2>${h.some(x=>x.best.w)?'Mejor peso por entreno (kg)':e.unit==='s'?'Mejor tiempo por entreno (s)':'Más repeticiones por entreno'}</h2>${chart(h)}<h2>Entrenos</h2><ul class="list">${[...h].reverse().map(x=>`<li class="row"><div><b>${date(x.at)}</b><span class="soft small">${x.sets.map(s=>setTxt(s,id)).join(', ')}</span></div></li>`).join('')}</ul>`:'<div class="empty"><b>Sin registros todavía</b><p>Cuando lo entrenes, aquí verás la evolución.</p></div>'}`;}
};
function chart(all){const h=all.slice(-20),k=all.some(x=>x.best.w)?'w':'r',v=h.map(x=>x.best[k]),lo=Math.min(...v),hi=Math.max(...v),pad=(hi-lo)*.15||Math.max(1,hi*.1),a=Math.max(0,lo-pad),b=hi+pad,W=340,H=170;
  const X=i=>h.length===1?W/2:8+i*(W-46)/(h.length-1),Y=n=>H-26-(n-a)/(b-a)*(H-50),pts=v.map((n,i)=>[X(i),Y(n)]);
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="De ${fmt(v[0])} a ${fmt(v.at(-1))}, máximo ${fmt(hi)}"><path class="g" d="M0 ${H-26}H${W}"/><path class="ln" d="M${pts.map(p=>p.join(' ')).join('L')}"/>${pts.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="5"/>`).join('')}<text class="last" text-anchor="middle" x="${pts.at(-1)[0]}" y="${pts.at(-1)[1]-13}">${fmt(v.at(-1))}</text>${h.length>1?`<text x="0" y="${H-6}">${short(h[0].at)}</text><text x="0" y="${pts[0][1]-13}">${fmt(v[0])}</text>`:''}<text x="${h.length>1?W:W/2}" y="${H-6}" text-anchor="${h.length>1?'end':'middle'}">${short(h.at(-1).at)}</text></svg>`;}
const ICON={hoy:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',gym:'M3 10v4M6 7v10M18 7v10M21 10v4M6 12h12',yoga:'M12 4.5a1.5 1.5 0 1 0 .01 0M12 9v6M12 10l-6 6M12 10l6 6M5 20h14M8 20l4-5 4 5',progreso:'M4 19h16M5 15l5-5 3 3 6-7'};
const TAB={hoy:'hoy',gym:'gym',rutina:'gym',editar:'gym',elegir:'gym',entreno:'gym',resumen:'gym',yoga:'yoga',sesion:'yoga',progreso:'progreso',ejercicio:'progreso'};
let pick=null,menu=null,play=null,shown='';
const route=()=>{let h=location.hash.slice(1)||'hoy';const [n,...r]=h.split('/');return [n,r.join('/')];};
const count=()=>{const s=db.active.ex.flatMap(e=>e.sets);return {all:s.length,done:s.filter(x=>x.done).length};};
function render(){const [n,id]=route(),html=Object.hasOwn(V,n)?V[n](id):null;if(html===null){location.replace('#hoy');return;}
  if(play&&n!=='practica'){play=null;hush();}
  app.innerHTML=html;document.body.classList.toggle('play',n==='practica');$('meta[name=theme-color]').content=n==='practica'?'#36203a':'#f8f2f3';
  $('#tabs').innerHTML=Object.entries({hoy:'Hoy',gym:'Gym',yoga:'Yoga y pilates',progreso:'Progreso'}).map(([k,t])=>`<a href="#${k}" ${TAB[n]===k?'aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[k]}"/></svg>${t}</a>`).join('');
  if(shown!==location.hash){scrollTo(0,0);shown=location.hash;app.focus({preventScroll:true});}tick();awake();}

// ---------- Relojes (basados en la hora real) ----------
// Cuenta atrás: un pitido corto en cada uno de los últimos 5 segundos, programado un poco antes para que caiga justo a tiempo.
let beep=null;
function tick(){const a=db.active,el=$('#elapsed');if(el&&a)el.textContent=`${Math.floor((Date.now()-a.at)/60000)} min`;
  const show=!!a?.rest&&!play;rest.hidden=!show;document.body.classList.toggle('resting',show);
  if(a?.rest){const l=Math.ceil((a.rest-Date.now())/1000);const ms=a.rest-Date.now(),n=Math.floor(ms/1000);if(ms>0&&n<=5&&ms-n*1000<=300&&beep!==n){beep=n;if(n)chime([880],(ms-n*1000)/1000,.15);}
    if(l<=0&&!a.rang){a.rang=true;persist();if(l>-5)chime([660,880,660]);}
    if(l<-60){a.rest=null;persist();rest.hidden=true;}else if(show){if(!rest.firstChild)rest.innerHTML='<strong><small></small><span role="timer"></span></strong><button data-act="rest" data-d="-15" aria-label="Quitar 15 segundos">−15</button><button data-act="rest" data-d="15" aria-label="Añadir 15 segundos">+15</button><button data-act="rest" data-d="0">Saltar</button>';
      rest.classList.toggle('over',l<=0);rest.querySelector('small').textContent=l>0?'Descanso':'Descanso terminado';rest.querySelector('span').textContent=l>0?mmss(l):'Siguiente serie';}}
  if(play&&!play.end)yoga();}
const total=()=>{const x=play.s.steps[play.i];return x.s+x.prep;};
function yoga(){const now=Date.now();if(play.on){const dt=(now-play.last)/1000;play.t+=dt;play.real+=dt;}play.last=now;
  if(play.t>=total()){step(1);return;}
  const x=play.s.steps[play.i],prep=play.t<x.prep;if(!prep&&!play.rang&&play.on){play.rang=true;if(x.prep)chime([523]);}
  const c=$('#clock');if(!c)return;c.textContent=mmss(Math.ceil((prep?x.prep:total())-play.t));$('#phase').textContent=play.on?(prep?'Prepárate':x.part):'En pausa';
  const all=duration(play.s),done=play.s.steps.slice(0,play.i).reduce((a,x)=>a+x.s+x.prep,0)+play.t;$('#bar').style.transform=`scaleX(${done/all})`;$('#left').textContent=`Quedan ${Math.max(1,Math.round((all-done)/60))} min`;}
const leer=s=>s.replace(/ (I{1,3})$/,(_,n)=>' '+['uno','dos','tres'][n.length-1]);
function announce(){const x=play.s.steps[play.i],p=POSES[x.p],largo=x.prep===PREP_LONG;say(leer(p.n)+(p.r&&db.settings.sanskrit!==false?`, ${p.r}`:'')+(x.side?`, ${largo?'lado ':''}${x.side}`:'')+(largo?`. ${p.c}`:''));}
const PREP_LONG=6;
function step(d){const i=play.i+d;if(i>=play.s.steps.length){play.end=true;play.on=false;db.yoga.push({at:Date.now(),id:play.s.id,name:play.s.name,mins:Math.max(1,Math.round(play.real/60))});persist();chime([523,659,784]);say('Sesión terminada');render();return;}
  play.i=Math.max(0,i);play.t=0;play.rang=false;play.last=Date.now();if(play.on)announce();render();}
setInterval(tick,250);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&play?.on){yoga();if(play&&!play.end){play.on=false;hush();render();}}awake();});

// ---------- Acciones ----------
const newSets=n=>Array.from({length:n},()=>({w:'',r:'',done:false}));
const activeEx=e=>({id:e.id,goal:{...e},sets:newSets(e.s)});
const defaults=id=>E[id].unit==='s'?{id,s:3,min:30,max:45}:{id,s:3,min:8,max:12};
const A={
start({id}){const r=routine(id);if(db.active)return go('entreno');db.active={at:Date.now(),rid:r.id,name:r.name,stretch:r.stretch||'estira-todo',ex:r.ex.map(activeEx),rest:null};menu=null;persist();go('entreno');},
check({i,j}){const x=db.active.ex[i],s=x.sets[j];if(s.done)s.done=false;else{const prev=lastSets(db.logs,x.id),p=prev?.[j]||prev?.at(-1);
  if(s.w==='')s.w=p?.w?String(p.w).replace('.',','):'';if(s.r==='')s.r=String(p?p.r:x.goal.min);
  if(!num(s.r))return toast(`Escribe ${E[x.id].unit==='s'?'los segundos':'las repeticiones'} de la serie`);
  s.done=true;const n=x.sets[+j+1];if(n&&!n.done&&n.w===''&&s.w)n.w=s.w;
  beep=null;db.active.rang=false;db.active.rest=count().done<count().all?Date.now()+E[x.id].rest*1000:null;}persist();render();},
addset({i}){db.active.ex[i].sets.push(newSets(1)[0]);persist();render();},
rmset({i}){const s=db.active.ex[i].sets;if(s.length>1)s.pop();else toast('Para quitar la única serie, quita el ejercicio');persist();render();},
rmex({i}){db.active.ex.splice(i,1);menu=null;persist();render();},
menu({i}){menu=menu===+i?null:+i;render();},
rest({d}){const a=db.active;if(!a)return;beep=null;if(+d&&a.rest){a.rest=Math.max(Date.now(),a.rest)+d*1000;a.rang=false;if(a.rest<=Date.now())a.rest=null;}else a.rest=null;persist();tick();},
finish(){const a=db.active,ex=a.ex.map(x=>({id:x.id,sets:x.sets.filter(s=>s.done&&num(s.r)).map(s=>({w:num(s.w),r:num(s.r)}))})).filter(x=>x.sets.length);if(!ex.length)return;
  const log={at:Date.now(),rid:a.rid,name:a.name,stretch:a.stretch,mins:Math.max(1,Math.round((Date.now()-a.at)/60000)),ex,pr:[...new Set(ex.filter(x=>isRecord(db.logs,x.id,x.sets)).map(x=>x.id))]};
  db.logs.push(log);db.active=null;if(!persist()){db.logs.pop();db.active=a;return;}go(`resumen/${log.at}`);},
discard(){db.active=null;persist();go('hoy');},
new(){db.draft={id:null,name:'',ex:[]};persist();go('editar');},
dup({id}){const r=routine(id);db.draft={id:null,name:`${r.name}, mi versión`,stretch:r.stretch,ex:r.ex.map(e=>({...e}))};persist();go('editar');},
edit({id}){db.draft=structuredClone(routine(id));persist();go('editar');},
cancel(){const id=db.draft?.id;db.draft=null;persist();go(id?`rutina/${id}`:'gym');},
delr({id}){db.custom=db.custom.filter(r=>r.id!==id);persist();go('gym');},
up({i}){const x=db.draft.ex;[x[i-1],x[i]]=[x[i],x[i-1]];persist();render();},
rm({i}){db.draft.ex.splice(i,1);persist();render();},
saver(){const d=db.draft,name=d.name.trim();if(!name)return toast('Ponle un nombre a la rutina');if(!d.ex.length)return toast('Añade al menos un ejercicio');
  const ex=d.ex.map(e=>({id:e.id,s:parseInt(e.s),min:parseInt(e.min),max:parseInt(e.max)}));
  const bad=ex.find(e=>!(e.s>0&&e.s<=12&&e.min>0&&e.max>=e.min&&e.max<=999));if(bad)return toast(`Revisa las series y repeticiones de ${E[bad.id].name}`);
  const r={id:d.id||'c'+Date.now(),name,stretch:d.stretch||'estira-todo',ex},k=db.custom.findIndex(x=>x.id===r.id);if(k>=0)db.custom[k]=r;else db.custom.push(r);db.draft=null;persist();location.replace(`#rutina/${r.id}`);},
pick({mode,i}){pick={mode,i,group:mode==='swap'?E[db.active.ex[i].id].group:'Todos'};go('elegir');},
unpick(){const m=pick.mode;location.replace(m==='draft'?'#editar':'#entreno');},
group({g}){pick.group=g;const x=$('.chips').scrollLeft;render();$('.chips').scrollLeft=x;},
choose({id}){const {mode,i}=pick;if(mode==='draft')db.draft.ex.push(defaults(id));else if(mode==='add')db.active.ex.push(activeEx(defaults(id)));else{const o=db.active.ex[i],n=E[id].unit===E[o.id].unit?{...o.goal,id}:defaults(id);db.active.ex[i]={...activeEx(n),sets:newSets(o.sets.length)};}menu=null;persist();toast(`${E[id].name}, añadido`);location.replace(mode==='draft'?'#editar':'#entreno');},
back(){if(window.history.length>1)window.history.back();else go('progreso');},
play({id}){unlock();play={s:SESSIONS.find(s=>s.id===id),i:0,t:0,real:0,on:true,last:Date.now()};announce();go('practica');},
listen(){if(!db.settings.voice)return toast('Activa antes la voz que guía');const p=POSES.guerrero2;say(leer(p.n)+(p.r&&db.settings.sanskrit!==false?`, ${p.r}`:'')+`, lado derecho. ${p.c}`);},
toggle(){yoga();if(!play||play.end)return;play.on=!play.on;play.last=Date.now();if(play.on){if(play.t<2)announce();}else hush();render();},
prev(){step(play.t>3+play.s.steps[play.i].prep?0:-1);},skip(){step(1);},leave(){go('hoy');},
cardio({m}){db.cardio.push({at:Date.now(),mins:+m});persist();render();},uncardio(){db.cardio.pop();persist();render();},
async export(){const at=Date.now(),saved=()=>{db.backupAt=at;persist();render();},name=`tempo-${new Date().toLocaleDateString('sv-SE')}.json`,f=new File([JSON.stringify({...db,active:null,draft:null})],name,{type:'application/json'});
  if(navigator.canShare?.({files:[f]})&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({files:[f]});saved();}catch(e){if(e.name!=='AbortError')toast('No se ha podido guardar la copia');}return;}
  const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);saved();},
import(){$('#file').click();}
};
let armed=null,armT;
document.addEventListener('click',ev=>{unlock();const b=ev.target.closest('[data-act]');if(!b||b.disabled)return;
  if(b.dataset.sure&&armed!==b){armed=b;clearTimeout(armT);const t=b.textContent;b.textContent=b.dataset.sure;armT=setTimeout(()=>{armed=null;if(b.isConnected)b.textContent=t;},3500);return;}
  armed=null;clearTimeout(armT);A[b.dataset.act](b.dataset);});
document.addEventListener('input',ev=>{const d=ev.target.dataset;if(d.set&&db.active){const s=db.active.ex[d.i].sets[d.j];s[d.set]=ev.target.value.replace(/[^\d.,]/g,'');persist();}
  else if(d.draft&&db.draft){if(d.i!==undefined)db.draft.ex[d.i][d.draft]=ev.target.value;else db.draft.name=ev.target.value;persist();}
  else if(d.setting){db.settings[d.setting]=ev.target.type==='checkbox'?ev.target.checked:ev.target.value;persist();if(d.setting==='voz')A.listen();}});
document.addEventListener('change',async ev=>{if(ev.target.id!=='file'||!ev.target.files[0])return;try{replace(parseBackup(await ev.target.files[0].text()));toast('Copia recuperada');render();}catch{toast('Ese archivo no es una copia válida de Tempo');ev.target.value='';}});
addEventListener('hashchange',render);
load();navigator.storage?.persist?.();render();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
