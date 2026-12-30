import {EXERCISES,ROUTINES,CYCLE} from './data.js';
// Nombre inicial de la app. No cambiar: se perdería el acceso a los datos guardados.
const KEY='serie-v1';
export const blank=()=>({v:1,custom:[],logs:[],yoga:[],cardio:[],active:null,draft:null,backupAt:0,settings:{voice:true,sound:true,sanskrit:true,voz:''}});
export const num=x=>{const n=parseFloat(String(x??'').replace(',','.'));return Number.isFinite(n)&&n>=0?n:null;};
// Comprueba la forma de una copia antes de sustituir los datos.
export function parseBackup(text){
  const d=JSON.parse(text),str=x=>typeof x==='string',sets=a=>Array.isArray(a)&&a.every(s=>s&&(s.w===null||typeof s.w==='number')&&typeof s.r==='number');
  const exOk=e=>e&&Object.hasOwn(EXERCISES,e.id);
  const ok=d&&d.v===1&&[d.custom,d.logs,d.yoga].every(Array.isArray)
    &&d.custom.every(r=>str(r?.id)&&/^c\d+$/.test(r.id)&&str(r.name)&&Array.isArray(r.ex)&&r.ex.every(e=>exOk(e)&&[e.s,e.min,e.max].every(n=>Number.isInteger(n)&&n>0)))
    &&d.logs.every(l=>Number.isFinite(l?.at)&&Number.isFinite(l.mins)&&str(l.name)&&str(l.rid)&&Array.isArray(l.ex)&&l.ex.every(e=>exOk(e)&&sets(e.sets)))
    &&d.yoga.every(y=>Number.isFinite(y?.at)&&str(y.id)&&str(y.name)&&Number.isFinite(y.mins))
    &&(d.cardio===undefined||Array.isArray(d.cardio)&&d.cardio.every(c=>Number.isFinite(c?.at)&&Number.isFinite(c.mins)));
  if(!ok)throw new Error('formato');
  return {...blank(),backupAt:Date.now(),custom:d.custom,logs:d.logs.map(l=>({...l,pr:Array.isArray(l.pr)?l.pr.filter(id=>l.ex.some(e=>e.id===id)):[]})),yoga:d.yoga,cardio:d.cardio||[],settings:{voice:d.settings?.voice!==false,sound:d.settings?.sound!==false,sanskrit:d.settings?.sanskrit!==false,voz:str(d.settings?.voz)?d.settings.voz:''}};
}
export let db=blank();
export function load(){const raw=localStorage.getItem(KEY);if(!raw)return;try{const d=JSON.parse(raw);if(d?.v===1)db={...blank(),...d};}catch{localStorage.setItem(KEY+'-dañado',raw);}}
export function save(){localStorage.setItem(KEY,JSON.stringify(db));}
export function replace(d){db=d;save();}
// Sesiones sin copia, solo cuando la más antigua lleva al menos 7 días esperando.
export const unsaved=(d,now=Date.now())=>{const p=[...d.logs,...d.yoga,...d.cardio].map(x=>x.at).filter(at=>at>d.backupAt);return p.length&&now-Math.min(...p)>=7*864e5?p.length:0;};
export const routine=id=>ROUTINES.find(r=>r.id===id)||db.custom.find(r=>r.id===id);
export const lastSets=(logs,id)=>{for(let i=logs.length-1;i>=0;i--){const e=logs[i].ex.find(e=>e.id===id);if(e)return e.sets;}return null;};
export const best=sets=>sets.reduce((a,s)=>{const w=s.w||0;return !a||w>a.w||(w===a.w&&s.r>a.r)?{w,r:s.r}:a;},null);
export const history=(logs,id)=>logs.flatMap(l=>{const sets=l.ex.filter(e=>e.id===id).flatMap(e=>e.sets);return sets.length?[{at:l.at,sets,best:best(sets)}]:[];});
export const nextId=logs=>{for(let i=logs.length-1;i>=0;i--){const k=CYCLE.indexOf(logs[i].rid);if(k>=0)return CYCLE[(k+1)%CYCLE.length];}return CYCLE[0];};
export const isRecord=(logs,id,sets)=>{const h=history(logs,id);if(!h.length)return false;const p=best(h.map(x=>x.best).map(b=>({w:b.w,r:b.r}))),n=best(sets);return n.w>p.w||(n.w===p.w&&n.r>p.r);};
export const volume=l=>l.ex.reduce((a,e)=>a+e.sets.reduce((b,s)=>b+(s.w||0)*s.r,0),0);
