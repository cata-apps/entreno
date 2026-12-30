import test from 'node:test'; import assert from 'node:assert/strict';
import {EXERCISES,ROUTINES,SESSIONS,GROUPS,duration} from '../data.js'; import {POSES,figure} from '../poses.js'; import {GYM,MUSCULOS,demo,mapa} from '../figuras-gym.js';
test('rutinas usan ejercicios existentes',()=>{for(const r of ROUTINES){assert(SESSIONS.some(s=>s.id===r.stretch));for(const e of r.ex){assert(EXERCISES[e.id],e.id);assert(e.min<=e.max);}}
 for(const e of Object.values(EXERCISES))assert(GROUPS.includes(e.group),e.id);});
test('sesiones usan posturas existentes y duran lo prometido',()=>{for(const s of SESSIONS){for(const x of s.steps)assert(POSES[x.p],x.p);
 const m=duration(s)/60;console.log(s.id,m.toFixed(1),s.steps.length);if(s.kind==='sesion')assert(m>=30&&m<=45.5,s.id+m);else if(s.kind==='casa')assert(m>=18&&m<=30,s.id+m);else assert(m>=8&&m<=16,s.id+m);}});
test('figuras sin coordenadas rotas',()=>{for(const id in POSES)assert(!/NaN|undefined/.test(figure(id)),id);});
test('cada ejercicio tiene dibujo y músculos',()=>{assert.deepEqual(Object.keys(GYM).sort(),Object.keys(EXERCISES).sort());
 for(const e of Object.values(EXERCISES)){assert(!/NaN|undefined/.test(demo(e.id,e.name)+mapa(e)),e.id);assert(e.prin.length,e.id);for(const m of [...e.prin,...e.sec])assert(MUSCULOS[m],e.id+m);}});
test('posturas con nombre e indicación; toda pronunciación tiene su nombre en sánscrito',()=>{for(const p of Object.values(POSES)){assert(p.n&&p.c);if(p.r)assert(p.s,p.n);}});
